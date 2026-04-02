'use client'
import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Swal from 'sweetalert2'
import { FaTrashAlt, FaImage } from 'react-icons/fa'

export default function HeroManagerPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    const [selectedFiles, setSelectedFiles] = useState([]);
    const [previewUrls, setPreviewUrls] = useState([]);
    const [isUploading, setIsUploading] = useState(false);
    const [heroList, setHeroList] = useState([]);
    const [isLoadingList, setIsLoadingList] = useState(true);

    useEffect(() => {
        if (status === "unauthenticated") router.push("/");
        if (status === "authenticated") fetchHeroes();
    }, [status, router]);

    const fetchHeroes = async () => {
        try {
            const res = await fetch('/api/admin/hero');
            const data = await res.json();
            setHeroList(data);
        } catch (error) {
            console.error("Fetch error:", error);
        } finally {
            setIsLoadingList(false);
        }
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            setSelectedFiles(prevFiles => [...prevFiles, ...files]);
            const newUrls = files.map(file => URL.createObjectURL(file));
            setPreviewUrls(prevUrls => [...prevUrls, ...newUrls]);
        }
        e.target.value = null;
    };

    const removeSelectedFile = (index) => {
        URL.revokeObjectURL(previewUrls[index]);
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
        setPreviewUrls(prev => prev.filter((_, i) => i !== index));
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (selectedFiles.length === 0) return;

        setIsUploading(true);
        try {
            for (const file of selectedFiles) {
                const formData = new FormData();
                formData.append('file', file);
                const uploadRes = await fetch('/api/upload', { method: 'POST', body: formData });
                const uploadResult = await uploadRes.json();

                if (uploadResult.success) {
                    await fetch('/api/admin/hero', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            image: uploadResult.url,
                            public_id: uploadResult.public_id || "",
                            title: "Professional",
                            accent: "Real Estate",
                            suffix: "Service",
                            description: "Find your dream home in Chiang Mai with NP68 Property."
                        })
                    });
                }
            }

            await Swal.fire({
                title: 'สำเร็จ!',
                text: `อัปโหลดรูปสไลด์ทั้งหมด ${selectedFiles.length} รูปเรียบร้อยแล้ว`,
                icon: 'success',
                confirmButtonColor: '#e36c2f',
                customClass: { popup: 'rounded-[2rem] font-prompt' }
            });

            // ✅ 1. เคลียร์ข้อมูลชุดที่เพิ่งส่ง แต่ยังคงอยู่ที่เดิมตามสั่ง
            setSelectedFiles([]);
            setPreviewUrls([]);
            fetchHeroes(); // ดึงข้อมูลใหม่มาโชว์ใน Gallery ทันที
        } catch (err) {
            Swal.fire('Error', 'เกิดข้อผิดพลาดในการอัปโหลด', 'error');
        } finally {
            setIsUploading(false);
        }
    };

    const handleDelete = async (id, public_id) => {
        const result = await Swal.fire({
            title: 'ยืนยันการลบ?',
            text: "รูปภาพจะถูกลบออกจากทั้งระบบและ Cloudinary",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#D90429',
            cancelButtonColor: '#1a1a1a',
            confirmButtonText: 'ยืนยันการลบ',
            customClass: { popup: 'rounded-[2rem] font-prompt' }
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch('/api/admin/hero', {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id, public_id })
                });
                if (res.ok) {
                    Swal.fire('ลบสำเร็จ!', '', 'success');
                    fetchHeroes();
                }
            } catch (error) {
                Swal.fire('Error', 'ไม่สามารถลบได้', 'error');
            }
        }
    };

    if (status === "loading") return <div className="text-center py-20 font-prompt">Checking Access...</div>;

    return (
        <main className="max-w-4xl mx-auto p-4 sm:p-6 font-prompt pt-10 pb-20">
            <h1 className="text-2xl font-bold mb-8 text-heading border-b pb-4 uppercase tracking-tighter">MANAGE HERO SLIDER</h1>

            <div className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-xl border border-border-light text-center mb-10">
                <label className="block text-sm font-bold text-gray-400 uppercase mb-4 tracking-widest text-start px-2">Upload New Slides</label>

                {previewUrls.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                        {previewUrls.map((url, idx) => (
                            <div key={idx} className="relative aspect-video rounded-xl overflow-hidden border border-border-light shadow-sm group">
                                <img src={url} className="w-full h-full object-cover" alt="preview" />
                                <button
                                    type="button"
                                    onClick={() => removeSelectedFile(idx)}
                                    className="absolute top-1 right-1 bg-black/50 text-white w-6 h-6 rounded-full text-[10px] flex items-center justify-center hover:bg-red-500 transition-colors"
                                >✕</button>
                            </div>
                        ))}
                    </div>
                )}

                <label htmlFor="hero-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl cursor-pointer bg-gray-50 hover:bg-stone-100 border-gray-300 transition-all mb-6">
                    <p className="text-xs text-gray-500 font-semibold px-4 text-center">
                        {selectedFiles.length > 0 ? `เลือกเพิ่มอีก หรือเตรียมอัปโหลด ${selectedFiles.length} รูป` : "คลิกเพื่อเลือกรูปภาพ (1920 x 1080)"}
                    </p>
                    <input id="hero-upload" type="file" multiple onChange={handleFileChange} className="hidden" accept="image/*" />
                </label>

                <button
                    onClick={handleUpload}
                    disabled={isUploading || selectedFiles.length === 0}
                    className="w-full py-4 bg-action text-white rounded-2xl font-bold hover:bg-action-hover transition-all shadow-lg disabled:bg-gray-300 active:scale-95 uppercase tracking-widest text-sm"
                >
                    {isUploading ? 'PROCESSING...' : `UPLOAD ${selectedFiles.length} SLIDES`}
                </button>
            </div>

            {/* ✅ 2. ส่วน Active Slider Gallery: แสดงภาพทั้งหมดในคอลเลกชัน */}
            <div className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-xl border border-border-light">
                <label className="block text-sm font-bold text-heading uppercase mb-6 tracking-widest text-start px-2">Active Slider Gallery ({heroList.length})</label>

                {isLoadingList ? (
                    <p className="text-center py-10 text-gray-400 animate-pulse">Loading gallery...</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {heroList.map((hero) => (
                            <div key={hero._id} className="group relative bg-bg-light rounded-2xl overflow-hidden border border-border-light transition-all hover:shadow-md">
                                <div className="aspect-video relative">
                                    <img src={hero.image} className="w-full h-full object-cover" alt="hero" />
                                    {/* ✅ 3. ปุ่มลบสัญลักษณ์เล็กๆ ที่มุมขวาบน (ปรับให้เห็นชัดบน Mobile) */}
                                    <button
                                        onClick={() => handleDelete(hero._id, hero.public_id)}
                                        className="absolute top-2 right-2 bg-red-600/90 text-white w-8 h-8 rounded-lg shadow-lg flex items-center justify-center active:scale-90 transition-all z-10"
                                        title="ลบรูปภาพนี้"
                                    >
                                        <FaTrashAlt size={14} />
                                    </button>
                                </div>
                                <div className="p-4 flex justify-between items-center">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Slider Item</span>
                                    <span className="text-[10px] text-gray-300 italic">{new Date(hero.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!isLoadingList && heroList.length === 0 && (
                    <div className="text-center py-20 border-2 border-dashed border-gray-100 rounded-[2rem]">
                        <FaImage className="mx-auto text-gray-200 text-5xl mb-4" />
                        <p className="text-gray-400 text-sm font-light">ยังไม่มีรูปสไลด์ในระบบ</p>
                    </div>
                )}
            </div>
        </main>
    )
}