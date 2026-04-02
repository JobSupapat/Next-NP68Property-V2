import { NextResponse } from "next/server";
import mongodbConnect from "@/lib/mongodb";
import Property from "@/lib/models/Property";

export async function GET() {
    try {
        await mongodbConnect();
        const properties = await Property.find({}).sort({ createdAt: -1 });

        // ✅ ป้องกันข้อมูลเก่าพัง: ตรวจสอบและเติมโครงสร้าง privateNote และฟิลด์ใหม่ก่อนส่งไป Frontend
        const sanitizedProperties = properties.map(doc => {
            const item = doc.toObject();
            if (!item.privateNote) {
                item.privateNote = {
                    ownerName: "",
                    ownerPhone: "",
                    appointments: []
                };
            } else {
                // ตรวจสอบ appointments ข้างใน
                item.privateNote.appointments = item.privateNote.appointments.map(appt => ({
                    ...appt,
                    customerPhone: appt.customerPhone || "" // ✅ กันเหนียวสำหรับข้อมูลก่อนหน้า
                }));
            }
            return item;
        });

        return NextResponse.json(sanitizedProperties);
    } catch (error) {
        console.error("GET ALL ERROR:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        await mongodbConnect();
        const body = await request.json();

        const propertyData = {
            title: body.title,
            description: body.description,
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
            isPetFriendly: body.isPetFriendly || false,
            // ✅ แมปข้อมูล Private Note และ Appointments ครบทุกฟิลด์
            privateNote: {
                ownerName: body.privateNote?.ownerName || "",
                ownerPhone: body.privateNote?.ownerPhone || "",
                appointments: body.privateNote?.appointments || []
            }
        };

        const newProperty = await Property.create(propertyData);
        return NextResponse.json({ message: "Success!", data: newProperty }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}