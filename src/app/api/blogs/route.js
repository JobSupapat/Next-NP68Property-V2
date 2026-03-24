import { NextResponse } from "next/server";
import mongodbConnect from "@/lib/mongodb";
import Blog from "@/lib/models/Blog";

export async function POST(request) {
    try {
        await mongodbConnect();
        const body = await request.json();

        // ✅ บันทึกข้อมูลลงฐานข้อมูล
        const newBlog = await Blog.create(body);

        return NextResponse.json({ success: true, data: newBlog }, { status: 201 });
    } catch (error) {
        console.error("Database Error:", error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function GET() {
    try {
        await mongodbConnect();
        // ✅ เรียงลำดับจากบทความใหม่ล่าสุดไปเก่า
        const blogs = await Blog.find({}).sort({ createdAt: -1 });
        return NextResponse.json(blogs);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 });
    }
}