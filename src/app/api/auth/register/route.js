import { NextResponse } from "next/server";
import mongodbConnect from "@/lib/mongodb";
import User from "@/lib/models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
    try {
        await mongodbConnect();

        // 🛡️ เช็คว่ามี User ในระบบหรือยัง (ถ้ามีแล้วไม่ให้สร้างเพิ่มเด็ดขาด)
        const userCount = await User.countDocuments();
        if (userCount >= 1) {
            return NextResponse.json({
                error: "ระบบจำกัดผู้ใช้งานเพียง 1 ท่านเท่านั้น และปัจจุบันระบบถูกล็อคแล้ว"
            }, { status: 403 });
        }

        const { username, password } = await req.json();

        if (!username || !password) {
            return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบถ้วน" }, { status: 400 });
        }

        const userExists = await User.findOne({ username });
        if (userExists) {
            return NextResponse.json({ error: "ชื่อผู้ใช้งานนี้มีคนใช้แล้ว" }, { status: 400 });
        }

        // ใช้ bcryptjs hash รหัสผ่าน
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ username, password: hashedPassword });

        return NextResponse.json({ success: true, message: "สร้างบัญชีสำเร็จ" }, { status: 201 });
    } catch (error) {
        console.error("Register Error:", error);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}