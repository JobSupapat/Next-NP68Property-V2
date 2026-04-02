import { NextResponse } from 'next/server';
import cloudinary from '@/lib/cloudinary'; // ✅ ใช้จาก Lib กลาง

export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file');

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const uploadResponse = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { folder: 'np68_properties' },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(buffer);
        });

        return NextResponse.json({ success: true, url: uploadResponse.secure_url, public_id: uploadResponse.public_id });

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}