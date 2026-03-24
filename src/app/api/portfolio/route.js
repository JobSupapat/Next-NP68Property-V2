import { NextResponse } from "next/server";
import mongodbConnect from "@/lib/mongodb";
import Portfolio from "@/lib/models/Portfolio";

// 📌 1. แก้ไขส่วน GET: เพื่อให้หน้าบ้านดึงข้อมูลไปโชว์ได้
export async function GET() {
    try {
        await mongodbConnect();
        // ดึงข้อมูล Portfolio อันล่าสุด
        const portfolio = await Portfolio.findOne().sort({ createdAt: -1 });

        // 🛡️ ป้องกัน SyntaxError: ถ้าไม่มีข้อมูล ให้ส่ง Object ว่างที่เป็น JSON กลับไป
        if (!portfolio) {
            return NextResponse.json({ description: "", images: [] }, { status: 200 });
        }

        return NextResponse.json(portfolio, { status: 200 });
    } catch (error) {
        console.error("GET Portfolio Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

// 📌 2. ส่วน POST: สำหรับบันทึกและอัปเดต (คงเดิมจากที่สรุปไว้)
export async function POST(req) {
    try {
        await mongodbConnect();
        const { description, images } = await req.json();

        let portfolio = await Portfolio.findOne().sort({ createdAt: -1 });

        if (portfolio) {
            // Update ข้อมูลเดิม
            if (description && description !== portfolio.description) {
                portfolio.description = description;
            }
            if (images && images.length > 0) {
                portfolio.images = [...portfolio.images, ...images];
            }
            await portfolio.save();
            return NextResponse.json({
                success: true,
                message: "Portfolio updated successfully",
                data: portfolio
            });
        } else {
            // สร้างใหม่ครั้งแรก
            const newPortfolio = await Portfolio.create({ description, images });
            return NextResponse.json({ success: true, data: newPortfolio }, { status: 201 });
        }
    } catch (error) {
        console.error("POST Portfolio Error:", error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}