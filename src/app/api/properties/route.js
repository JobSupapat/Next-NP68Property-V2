import { NextResponse } from "next/server";
import mongodbConnect from "@/lib/mongodb";
import Property from "@/lib/models/Property";

export async function GET() {
    try {
        await mongodbConnect();
        const properties = await Property.find({}).sort({ createdAt: -1 });
        return NextResponse.json(properties);
    } catch (error) {
        return NextResponse.json({ error: "Failed" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        await mongodbConnect();
        const body = await request.json();

        console.log("--- BINDING DATA TO MODEL ---");

        // 📌 สร้าง Object ใหม่ และเพิ่ม description เข้าไปเพื่อให้ตรงตาม Schema
        const propertyData = {
            title: body.title,
            description: body.description, // ✅ เพิ่มฟิลด์นี้เพื่อให้บันทึกข้อมูลลง MongoDB ได้
            price: Number(body.price),
            zone: body.zone ? body.zone.trim().toUpperCase() : "OTHERS",
            location: body.location,
            type: body.type,
            status: body.status,
            beds: Number(body.beds),
            baths: Number(body.baths),
            cars: Number(body.cars),
            sqm: Number(body.sqm),
            images: body.images || [],
            isFeatured: body.isFeatured || false,
            isPetFriendly: body.isPetFriendly || false
        };

        const newProperty = await Property.create(propertyData);

        return NextResponse.json({
            message: "Success!",
            data: newProperty
        }, { status: 201 });
    } catch (error) {
        console.error("API ERROR:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}