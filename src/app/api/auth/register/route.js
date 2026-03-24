import { NextResponse } from "next/server";
import mongodbConnect from "@/lib/mongodb";
import User from "@/lib/models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
    // 🔒 [SECURITY UPDATE]: ปิดระบบ Register ชั่วคราวตามสั่ง PM
    return NextResponse.json({
        error: "ระบบลงทะเบียนปิดชั่วคราว กรุณาติดต่อผู้ดูแลระบบ"
    }, { status: 403 });

    /* โค้ดเดิมถูก Comment ไว้เพื่อรอการกลับมาเปิดใช้งานในอนาคต
    try {
        await mongodbConnect();
        const { username, password } = await req.json();
        if (!username || !password) {
            return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบถ้วน" }, { status: 400 });
        }
        const userExists = await User.findOne({ username });
        if (userExists) {
            return NextResponse.json({ error: "ชื่อผู้ใช้งานนี้มีคนใช้แล้ว" }, { status: 400 });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ username, password: hashedPassword });
        return NextResponse.json({ success: true, message: "สร้างบัญชีสำเร็จ" }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
    */
}