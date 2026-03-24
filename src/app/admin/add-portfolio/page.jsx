'use client'
import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'; // 📌 ใช้สำหรับเช็ค Session ฝั่ง Client
import { useRouter } from 'next/navigation'; // 📌 ใช้สำหรับ Redirect

export default function AddPortfolioPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    const [description, setDescription] = useState('');
    const [isEditDesc, setIsEditDesc] = useState(false);
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [isUploading, setIsUploading] = useState(false);

    // 🛡️ 1. ระบบความปลอดภัย: ถ้าไม่ได้ Login ให้ดีดกลับหน้า Home
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/");
        }
    }, [status, router]);

    // 📌 2. ดึงข้อมูล Description เดิมมาแสดง
    useEffect(() => {
        if (status === "authenticated") {
            fetch('/api/portfolio')
                .then(res => res.json())
                .then(data => {
                    if (data && data.description) setDescription(data.description);
                });
        }
    }, [status]);

    // --- ฟังก์ชันจัดการรูปภาพ 1:1 (Logic เดิมที่ Manager ทดสอบแล้วว่าดี) ---
    const processImage = (file) => {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = (event) => {
                const img = new Image();
                img.src = event.target.result;
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const targetSize = 1080;
                    canvas.width = targetSize;
                    canvas.height = targetSize;
                    const ctx = canvas.getContext('2d');
                    const minSide = Math.min(img.width, img.height);
                    const sx = (img.width - minSide) / 2;
                    const sy = (img.height - minSide) / 2;
                    ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, targetSize, targetSize);
                    canvas.toBlob((blob) => {
                        resolve(new File([blob], file.name, { type: 'image/jpeg' }));
                    }, 'image/jpeg', 0.85);
                };
            };
        });
    };

    const handleFileChange = async (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;
        setIsUploading(true);
        const processed = [];
        for (const file of files) {
            const result = await processImage(file);
            processed.push(result);
        }
        setSelectedFiles(processed);
        setIsUploading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (selectedFiles.length === 0 && !isEditDesc) {
            alert("Manager ครับ! กรุณาเลือกรูปภาพ หรือกด Edit เพื่อแก้ไขข้อความก่อนครับ");
            return;
        }

        setIsUploading(true);
        try {
            let uploadedUrls = [];
            for (const file of selectedFiles) {
                const data = new FormData();
                data.append('file', file);
                const uploadRes = await fetch('/api/upload', { method: 'POST', body: data });
                const result = await uploadRes.json();
                if (result.success) uploadedUrls.push(result.url);
            }

            const res = await fetch('/api/portfolio', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    description,
                    images: uploadedUrls
                })
            });

            if (res.ok) {
                alert("Manager ครับ! บันทึกข้อมูล Portfolio เรียบร้อยแล้ว");
                setSelectedFiles([]);
                setIsEditDesc(false);
            }
        } catch (error) {
            alert("Error: " + error.message);
        } finally {
            setIsUploading(false);
        }
    };

    // ระหว่างรอโหลดสถานะ หรือถ้าไม่ได้ Login ไม่ต้องแสดงผล UI
    if (status === "loading") return <div className="text-center py-20 font-prompt">Checking Access...</div>;
    if (!session) return null;

    return (
        <div className="max-w-3xl mx-auto p-4 sm:p-8 bg-white shadow-lg my-10 rounded-xl border border-gray-100 font-prompt">
            <h1 className="text-2xl font-bold mb-8 text-primary border-b pb-4 uppercase tracking-tighter">
                Manage Portfolio
            </h1>

            <form onSubmit={handleSubmit} className="space-y-8">

                {/* ส่วน Description พร้อมปุ่ม Edit */}
                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                    <div className="flex justify-between items-center mb-3">
                        <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                            Portfolio Header Description
                        </label>
                        <button
                            type="button"
                            onClick={() => setIsEditDesc(!isEditDesc)}
                            className={`px-4 py-1 rounded-full text-xs font-bold transition-all ${isEditDesc ? 'bg-red-100 text-red-600' : 'bg-primary text-white hover:bg-opacity-90'
                                }`}
                        >
                            {isEditDesc ? 'CANCEL EDIT' : 'EDIT TEXT'}
                        </button>
                    </div>

                    <textarea
                        className={`w-full p-4 border rounded-lg text-sm outline-none transition-all duration-300 ${isEditDesc
                            ? 'bg-white border-primary ring-2 ring-primary/10 h-40'
                            : 'bg-gray-100 border-transparent text-gray-500 cursor-not-allowed h-24'
                            }`}
                        placeholder="Expertise in Chiang Mai Real Estate..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        disabled={!isEditDesc}
                    />
                    {!isEditDesc && <p className="text-[10px] text-gray-400 mt-2 italic">* กดปุ่ม EDIT TEXT ด้านบนเพื่อแก้ไขข้อความนี้</p>}
                </div>

                {/* ส่วนเพิ่มรูปภาพ */}
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
                        Add New Photos (Auto 1:1)
                    </label>
                    <label htmlFor="portfolio-upload" className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed rounded-xl cursor-pointer bg-blue-50/50 hover:bg-blue-50 border-blue-200 transition-all group">
                        <div className="text-center p-6">
                            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                            </div>
                            <p className="text-sm text-blue-700 font-bold">
                                {selectedFiles.length > 0 ? `เตรียมเพิ่ม ${selectedFiles.length} รูป` : "คลิกเพื่อเพิ่มรูปภาพผลงานใหม่"}
                            </p>
                            <p className="text-[10px] text-gray-400 mt-2 italic">ถ่ายมาแบบไหนก็ได้ ระบบจะจัดการให้เป็น 1:1 อัตโนมัติ</p>
                        </div>
                        <input id="portfolio-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" multiple />
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={isUploading}
                    className={`w-full py-4 text-white font-bold rounded-lg shadow-xl transition-all uppercase tracking-widest text-sm ${isUploading ? 'bg-gray-400' : 'bg-primary hover:shadow-primary/20 active:scale-[0.98]'
                        }`}
                >
                    {isUploading ? 'PROCESSING...' : 'SAVE CHANGES'}
                </button>
            </form>
        </div>
    );
}