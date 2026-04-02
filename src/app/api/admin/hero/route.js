import { NextResponse } from "next/server";
import mongodbConnect from "@/lib/mongodb";
import Hero from "@/lib/models/Hero"; // ✅ ใช้ Model ที่เรามีอยู่แล้ว
import { getServerSession } from "next-auth";
import { v2 as cloudinary } from 'cloudinary';

// 1. GET: ดึงข้อมูลรูปสไลด์ทั้งหมดมาแสดง
export async function GET() {
    try {
        await mongodbConnect();
        const heroes = await Hero.find({}).sort({ order: 1, createdAt: -1 });
        return NextResponse.json(heroes);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch heroes" }, { status: 500 });
    }
}

// 2. POST: เพิ่มรูปสไลด์ใหม่
export async function POST(req) {
    try {
        const session = await getServerSession();
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        await mongodbConnect();
        const body = await req.json();
        const newHero = await Hero.create(body);

        return NextResponse.json({ success: true, data: newHero }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

// 3. DELETE: ลบรูปสไลด์
export async function DELETE(req) {
    try {
        const session = await getServerSession();
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { id, public_id } = await req.json(); // รับ ID ของ DB และ ID ของ Cloudinary

        // 1. ลบที่ Cloudinary
        if (public_id) {
            await cloudinary.uploader.destroy(public_id);
        }

        // 2. ลบที่ MongoDB
        await mongodbConnect();
        await Hero.findByIdAndDelete(id);

        return NextResponse.json({ success: true, message: "Deleted successfully" });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}