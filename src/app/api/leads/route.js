import { NextResponse } from "next/server";
import mongodbConnect from "@/lib/mongodb";
// ปรับให้เป็น Lead (ตัวใหญ่) เพื่อให้ตรงกับการเรียกใช้งานข้างล่าง
import Lead from "@/lib/models/lead";

export async function POST(request) {
    try {
        const body = await request.json();
        await mongodbConnect();

        // บันทึกลง MongoDB ผ่าน Model Lead (ตอนนี้ชื่อจะตรงกันแล้ว)
        const newLead = await Lead.create(body);

        return NextResponse.json({
            success: true,
            message: "ได้รับข้อมูลเรียบร้อยแล้ว",
            data: newLead
        }, { status: 201 });
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}