import { NextResponse } from "next/server";
import mongodbConnect from "@/lib/mongodb";
import Property from "@/lib/models/Property";
import cloudinary from "@/lib/cloudinary"; // ✅ Import จาก Lib ที่เราสร้าง

// ฟังก์ชันดึง public_id จาก URL ของ Cloudinary
const getPublicIdFromUrl = (url) => {
    try {
        // ตัวอย่าง URL: .../upload/v12345/np68_properties/abcde.jpg
        const parts = url.split('/');
        const fileName = parts[parts.length - 1].split('.')[0]; // abcde
        const folder = parts[parts.length - 2]; // np68_properties
        return `${folder}/${fileName}`; // คืนค่า np68_properties/abcde
    } catch (error) {
        return null;
    }
};

export async function GET(request, { params }) {
    try {
        await mongodbConnect();
        const { id } = await params;
        const property = await Property.findById(id);

        if (!property) return NextResponse.json({ message: "Not Found" }, { status: 404 });

        // ✅ [Sanitization] ป้องกันข้อมูลเก่าพัง: เติมโครงสร้าง privateNote ถ้าไม่มีใน DB
        const data = property.toObject();
        if (!data.privateNote) {
            data.privateNote = {
                ownerName: "",
                ownerPhone: "",
                appointments: []
            };
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(request, { params }) {
    try {
        await mongodbConnect();
        const { id } = await params;
        const body = await request.json();

        // ✅ บังคับโครงสร้าง privateNote ให้ถูกต้องตอน Save หรือ Update
        const updatedData = {
            ...body,
            privateNote: {
                ownerName: body.privateNote?.ownerName || "",
                ownerPhone: body.privateNote?.ownerPhone || "",
                appointments: Array.isArray(body.privateNote?.appointments)
                    ? body.privateNote.appointments
                    : []
            }
        };

        const updated = await Property.findByIdAndUpdate(id, updatedData, { new: true });
        return NextResponse.json(updated);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        await mongodbConnect();
        const { id } = await params;

        // 1. หาข้อมูลทรัพย์สินก่อนลบ
        const property = await Property.findById(id);
        if (!property) return NextResponse.json({ message: "Not Found" }, { status: 404 });

        // 2. ลบรูปใน Cloudinary
        if (property.images && property.images.length > 0) {
            for (const imgUrl of property.images) {
                const publicId = getPublicIdFromUrl(imgUrl);
                if (publicId) {
                    await cloudinary.uploader.destroy(publicId);
                }
            }
        }

        // 3. ลบใน MongoDB
        await Property.findByIdAndDelete(id);

        return NextResponse.json({ message: "Deleted successfully from DB and Cloudinary" });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}