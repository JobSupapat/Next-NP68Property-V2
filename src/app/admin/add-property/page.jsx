'use client'
import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function AddPropertyPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    // 🛡️ ป้องกันการเข้าถึงถ้าไม่ได้ Login
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/");
        }
    }, [status, router]);

    const initialFormState = {
        title: '',
        description: '',
        price: '',
        zone: '',
        location: '',
        type: 'House',
        status: 'Sale',
        beds: 0,
        baths: 0,
        cars: 0,
        sqm: 0,
        images: [],
        isFeatured: false,
        isPetFriendly: false // ✅ ตั้งค่าเริ่มต้น
    };

    const [formData, setFormData] = useState(initialFormState);
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [isUploading, setIsUploading] = useState(false);

    if (status === "loading") return <div className="text-center py-20 font-prompt">Loading...</div>;
    if (!session) return null;

    const formatPrice = (val) => {
        if (!val) return "";
        const number = val.replace(/,/g, "").replace(/\D/g, "");
        return number.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    const handlePriceChange = (e) => {
        const formatted = formatPrice(e.target.value);
        setFormData({ ...formData, price: formatted });
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 7) {
            alert("Manager ครับ! ระบบจำกัดให้อัปโหลดได้ไม่เกิน 7 รูปครับ");
            e.target.value = null;
            setSelectedFiles([]);
            return;
        }
        setSelectedFiles(files);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsUploading(true);
        try {
            let uploadedUrls = [];
            if (selectedFiles.length > 0) {
                for (const file of selectedFiles) {
                    const data = new FormData();
                    data.append('file', file);
                    const uploadRes = await fetch('/api/upload', { method: 'POST', body: data });
                    const uploadResult = await uploadRes.json();
                    if (uploadResult.success) uploadedUrls.push(uploadResult.url);
                }
            }

            // ✅ สร้าง Object ข้อมูลสุดท้ายที่จะส่งไป API
            const finalData = {
                ...formData,
                price: Number(formData.price.replace(/,/g, "")),
                images: uploadedUrls,
                beds: Number(formData.beds),
                baths: Number(formData.baths),
                cars: Number(formData.cars),
                sqm: Number(formData.sqm),
                // ✅ ระบุ Boolean ให้ชัดเจนเพื่อป้องกันความผิดพลาดจังหวะเขียนลง DB
                isFeatured: Boolean(formData.isFeatured),
                isPetFriendly: Boolean(formData.isPetFriendly)
            };

            // Debug ดูค่าก่อนส่ง (กด F12 ดูใน Browser Console)
            console.log("Final Data to MongoDB:", finalData);

            const res = await fetch('/api/properties', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(finalData)
            });

            if (res.ok) {
                alert("บันทึกข้อมูลสำเร็จ!");
                setFormData(initialFormState);
                setSelectedFiles([]);
                e.target.reset();
                router.refresh();
            }
        } catch (err) {
            alert("Error: " + err.message);
        } finally {
            setIsUploading(false);
        }
    }

    return (
        <div className="max-w-2xl mx-auto p-4 sm:p-8 bg-white shadow-lg my-6 sm:my-10 rounded-md border border-gray-100 font-prompt">
            <h1 className="text-xl sm:text-2xl font-bold mb-6 text-[#001b47] border-b pb-4 uppercase">
                Add New Property
            </h1>
            <form onSubmit={handleSubmit} className="space-y-5">
                {/* อัปโหลดรูปภาพ */}
                <div className="relative">
                    <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 border-gray-300 transition-all">
                        <div className="flex flex-col items-center justify-center pt-4 pb-4 text-center">
                            <p className="text-xs sm:text-sm text-gray-500 font-semibold">
                                {selectedFiles.length > 0 ? `เลือกแล้ว ${selectedFiles.length} รูป` : "คลิกเพื่อเลือกรูปภาพ (สูงสุด 7 รูป)"}
                            </p>
                        </div>
                        <input id="file-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" multiple required />
                    </label>
                </div>

                {/* หัวข้อ */}
                <input
                    className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-[#001b47]"
                    placeholder="หัวข้อประกาศ (Title)"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                />

                {/* ราคา และ โซน */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative">
                        <input className="w-full p-3 border rounded text-sm outline-none pr-10 focus:ring-1 focus:ring-[#001b47]" type="text" placeholder="ราคา (Price)" value={formData.price} onChange={handlePriceChange} required />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400 italic">THB</span>
                    </div>
                    <input className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-[#001b47]" placeholder="โซน (Zone) เช่น MAE RIM" value={formData.zone} onChange={(e) => setFormData({ ...formData, zone: e.target.value })} required />
                </div>

                {/* ทำเลละเอียด */}
                <input className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-[#001b47]" placeholder="ทำเลละเอียด (Location)" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} required />

                {/* ประเภท และ สถานะ */}
                <div className="grid grid-cols-2 gap-4">
                    <select className="border p-3 rounded bg-white text-sm" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                        <option value="House">House</option>
                        <option value="Condo">Condo</option>
                        <option value="Land">Land</option>
                    </select>
                    <select className="border p-3 rounded bg-white text-sm" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                        <option value="Sale">For Sale</option>
                        <option value="Rent">For Rent</option>
                    </select>
                </div>

                {/* รายละเอียดตัวเลข */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['beds', 'baths', 'cars', 'sqm'].map((key) => (
                        <div key={key} className="flex flex-col">
                            <label className="text-[10px] uppercase font-bold text-gray-400 mb-1">{key}</label>
                            <input type="number" className="border p-2 rounded text-sm outline-none focus:border-[#001b47]" value={formData[key]} onChange={(e) => setFormData({ ...formData, [key]: e.target.value })} />
                        </div>
                    ))}
                </div>

                {/* รายละเอียดเพิ่มเติม (Description) */}
                <div className="flex flex-col">
                    <label className="text-[10px] uppercase font-bold text-gray-400 mb-1">รายละเอียดเพิ่มเติม (Description)</label>
                    <textarea
                        className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-[#001b47] min-h-[120px]"
                        placeholder="รายละเอียดเชิงลึกของบ้าน..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                </div>

                {/* Option เพิ่มเติม: Featured & Pet Friendly */}
                <div className="flex flex-wrap items-center gap-6 py-2 border-t border-gray-50 mt-2">
                    {/* Featured */}
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="isFeatured"
                            className="w-4 h-4 accent-[#001b47] cursor-pointer"
                            checked={formData.isFeatured}
                            onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                        />
                        <label htmlFor="isFeatured" className="text-sm font-medium text-gray-700 cursor-pointer">ทรัพย์แนะนำ (Featured)</label>
                    </div>

                    {/* Pet Friendly */}
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="isPetFriendly"
                            className="w-4 h-4 accent-green-600 cursor-pointer"
                            checked={formData.isPetFriendly}
                            onChange={(e) => setFormData({ ...formData, isPetFriendly: e.target.checked })}
                        />
                        <label htmlFor="isPetFriendly" className="text-sm font-medium text-gray-700 cursor-pointer flex items-center">
                            เลี้ยงสัตว์ได้ (Pet Friendly) 🐾
                        </label>
                    </div>
                </div>

                {/* ปุ่มบันทึก */}
                <button
                    type="submit"
                    disabled={isUploading}
                    className={`w-full py-4 text-white font-bold rounded shadow-md transition-all text-sm uppercase tracking-widest ${isUploading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#001b47] hover:bg-[#002a6e] active:scale-[0.98]'}`}
                >
                    {isUploading ? 'กำลังบันทึกข้อมูล...' : 'บันทึกข้อมูลเข้าฐานข้อมูล'}
                </button>
            </form>
        </div>
    )
}