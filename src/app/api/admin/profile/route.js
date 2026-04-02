// ✅ แก้ไขไฟล์ /api/admin/profile/route.js
import { NextResponse } from "next/server";
import mongodbConnect from "@/lib/mongodb";
import User from "@/lib/models/User";
import { getServerSession } from "next-auth";

export async function GET() {
    try {
        const session = await getServerSession();
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        await mongodbConnect();
        // ค้นหาด้วย username จาก session
        const user = await User.findOne({ username: session.user.name }).select("-password");

        if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

        // ✅ ส่งค่าออกไปให้ครบ รวมถึง name และ wechat
        const responseData = {
            _id: user._id,
            username: user.username,
            name: user.name || "", // ดึงชื่อจาก Schema
            image: user.image || "",
            description: user.description || "",
            phone: user.phone || "+66 62 919 7915",
            facebook: user.facebook || "https://www.facebook.com/share/1AiTqGMX48/",
            line: user.line || "https://lin.ee/tXdZObI",
            whatsapp: user.whatsapp || "https://wa.me/message/NPL2N2PQLC5BJ1",
            wechat: user.wechat || "nutchareeproperty"
        };

        return NextResponse.json(responseData);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(req) {
    try {
        const session = await getServerSession();
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        await mongodbConnect();

        // ✅ แก้ไขตรงนี้: ระบุฟิลด์ที่จะบันทึกให้ชัดเจน (โดยเฉพาะ name)
        const updateData = {
            name: body.name,
            description: body.description,
            image: body.image,
            // ฟิลด์ด้านล่างนี้ถึงแม้หน้าจอจะล็อค แต่ส่งค่าเดิมกลับมาบันทึกได้เพื่อความครบถ้วน
            phone: body.phone,
            facebook: body.facebook,
            line: body.line,
            whatsapp: body.whatsapp,
            wechat: body.wechat
        };

        const updatedUser = await User.findOneAndUpdate(
            { username: session.user.name },
            { $set: updateData },
            { new: true }
        ).select("-password");

        return NextResponse.json({ success: true, data: updatedUser });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}