// src/app/api/public/admin/route.js
import { NextResponse } from "next/server";
import mongodbConnect from "@/lib/mongodb";
import User from "@/lib/models/User";

export async function GET() {
    try {
        await mongodbConnect();
        // ดึง Admin คนแรกมาโชว์ (ในระบบเรามีคนเดียว) เลือกเฉพาะฟิลด์ที่ต้องใช้โชว์หน้าบ้าน
        const admin = await User.findOne({}).select("name image phone line whatsapp wechat -_id");

        if (!admin) return NextResponse.json({ error: "Admin not found" }, { status: 404 });

        // ✅ ส่งค่ากลับพร้อมค่า Default กรณีข้อมูลใน DB ว่างเหมือนใน API Profile เดิม
        const responseData = {
            name: admin.name || "Nutcharee Property",
            image: admin.image || "",
            phone: admin.phone || "+66 62 919 7915",
            line: admin.line || "https://lin.ee/tXdZObI",
            whatsapp: admin.whatsapp || "https://wa.me/message/NPL2N2PQLC5BJ1",
            wechat: admin.wechat || "nutchareeproperty"
        };

        return NextResponse.json(responseData);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}