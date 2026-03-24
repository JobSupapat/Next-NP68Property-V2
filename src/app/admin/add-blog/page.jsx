'use client'
import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function AddBlogPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/");
        }
    }, [status, router]);

    const [formData, setFormData] = useState({ title: '', content: '' });
    const [selectedFile, setSelectedFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);

    if (status === "loading") return <div className="text-center py-20 font-prompt text-[#001b47]">กำลังตรวจสอบสิทธิ์...</div>;
    if (!session) return null;

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) setSelectedFile(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsUploading(true);

        try {
            let uploadedUrl = "";

            // 1. อัปโหลดรูปภาพไป Cloudinary
            if (selectedFile) {
                const data = new FormData();
                data.append('file', selectedFile);
                const uploadRes = await fetch('/api/upload', { method: 'POST', body: data });
                const uploadResult = await uploadRes.json();

                // ✅ ตรวจสอบ success ตาม API upload ที่เรามี
                if (uploadResult.success) {
                    uploadedUrl = uploadResult.url;
                } else {
                    throw new Error("อัปโหลดรูปภาพไม่สำเร็จ");
                }
            }

            // 2. เตรียมข้อมูลและส่งไปบันทึกที่ MongoDB
            const finalData = {
                title: formData.title,
                content: formData.content,
                image: uploadedUrl,
                author: session.user.name || "Admin"
            };

            const res = await fetch('/api/blogs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(finalData)
            });

            const result = await res.json();

            if (res.ok && result.success) {
                alert("Manager ครับ! บันทึกบทความเรียบร้อยแล้ว");
                router.push('/blog');
                router.refresh();
            } else {
                throw new Error(result.error || "บันทึกข้อมูลไม่สำเร็จ");
            }
        } catch (err) {
            alert("เกิดข้อผิดพลาด: " + err.message);
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-4 sm:p-8 bg-white shadow-lg my-6 sm:my-10 rounded-xl border border-gray-100 font-prompt">
            <h1 className="text-xl sm:text-2xl font-bold mb-6 text-[#001b47] border-b pb-4 uppercase tracking-wider">
                Write New Blog Post
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* อัปโหลดรูปภาพ */}
                <div className="relative">
                    <label htmlFor="blog-upload" className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 border-gray-300 transition-all">
                        <div className="flex flex-col items-center justify-center pt-4 pb-4 text-center">
                            <p className="text-xs sm:text-sm text-gray-500 font-semibold px-4">
                                {selectedFile ? `เลือกแล้ว: ${selectedFile.name}` : "คลิกเพื่อเลือกรูปหน้าปกบทความ"}
                            </p>
                        </div>
                        <input id="blog-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" required />
                    </label>
                </div>

                <div className="flex flex-col">
                    <label className="text-[10px] uppercase font-bold text-gray-400 mb-1">หัวข้อบทความ</label>
                    <input
                        className="w-full p-3 border rounded-lg text-sm outline-none focus:ring-1 focus:ring-[#001b47]"
                        placeholder="หัวข้อบทความ..."
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                    />
                </div>

                <div className="flex flex-col">
                    <label className="text-[10px] uppercase font-bold text-gray-400 mb-1">เนื้อหาบทความ</label>
                    <textarea
                        className="w-full p-3 border rounded-lg text-sm outline-none focus:ring-1 focus:ring-[#001b47] min-h-[300px] leading-relaxed"
                        placeholder="เขียนเนื้อหาของคุณที่นี่..."
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={isUploading}
                    className={`w-full py-4 text-white font-bold rounded-lg shadow-md transition-all text-sm uppercase tracking-widest ${isUploading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#001b47] hover:bg-black active:scale-[0.98]'}`}
                >
                    {isUploading ? 'กำลังประมวลผล...' : 'เผยแพร่บทความ'}
                </button>
            </form>
        </div>
    );
}