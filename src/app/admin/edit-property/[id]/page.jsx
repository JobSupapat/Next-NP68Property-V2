'use client'
import React, { use, useState, useEffect } from 'react'
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function EditPropertyPage({ params }) {
    const { id } = use(params); // Next.js 16 Asynchronous Params
    const { data: session, status } = useSession();
    const router = useRouter();

    const [formData, setFormData] = useState({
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
        isFeatured: false
    });

    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    // 1. ดึงข้อมูลเดิมมาแสดง
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/");
            return;
        }

        const fetchProperty = async () => {
            try {
                const res = await fetch(`/api/properties/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    // แปลงราคาให้เป็น String พร้อม Comma สำหรับแสดงใน Input
                    const formattedPrice = data.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                    setFormData({ ...data, price: formattedPrice });
                }
            } catch (err) {
                console.error("Fetch Error:", err);
            } finally {
                setLoading(false);
            }
        };

        if (status === "authenticated") {
            fetchProperty();
        }
    }, [id, status, router]);

    // 2. ฟังก์ชันจัดการ Format ราคา (เหมือนหน้า Add)
    const handlePriceChange = (e) => {
        const val = e.target.value;
        const number = val.replace(/,/g, "").replace(/\D/g, "");
        const formatted = number.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        setFormData({ ...formData, price: formatted });
    };

    // 3. ฟังก์ชันบันทึกข้อมูล (PUT)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const finalData = {
                ...formData,
                price: Number(formData.price.replace(/,/g, "")), // แปลงกลับเป็น Number ก่อนส่ง
                beds: Number(formData.beds),
                baths: Number(formData.baths),
                cars: Number(formData.cars),
                sqm: Number(formData.sqm),
            };

            const res = await fetch(`/api/properties/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(finalData)
            });

            if (res.ok) {
                alert("แก้ไขข้อมูลสำเร็จ! ✨");
                router.push(`/property/${id}`); // กลับไปหน้ารายละเอียด
                router.refresh();
            } else {
                alert("ไม่สามารถบันทึกข้อมูลได้");
            }
        } catch (err) {
            alert("Error: " + err.message);
        } finally {
            setIsSaving(false);
        }
    };

    if (status === "loading" || loading) return <div className="text-center py-20 font-prompt">กำลังโหลดข้อมูล...</div>;

    return (
        <div className="max-w-2xl mx-auto p-4 sm:p-8 bg-white shadow-lg my-6 sm:my-10 rounded-md border border-gray-100 font-prompt">
            <h1 className="text-xl sm:text-2xl font-bold mb-6 text-[#001b47] border-b pb-4 uppercase flex items-center gap-2">
                <span>✏️</span> Edit Property
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* หัวข้อ */}
                <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 mb-1">หัวข้อประกาศ (Title)</label>
                    <input
                        className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-[#001b47]"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                    />
                </div>

                {/* ราคา และ โซน */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="text-[10px] uppercase font-bold text-gray-400 mb-1">ราคา (Price)</label>
                        <div className="relative">
                            <input className="w-full p-3 border rounded text-sm outline-none pr-10 focus:ring-1 focus:ring-[#001b47]" type="text" value={formData.price} onChange={handlePriceChange} required />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400 italic">THB</span>
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] uppercase font-bold text-gray-400 mb-1">โซน (Zone)</label>
                        <input className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-[#001b47]" value={formData.zone} onChange={(e) => setFormData({ ...formData, zone: e.target.value })} required />
                    </div>
                </div>

                {/* ทำเลละเอียด */}
                <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 mb-1">ทำเล (Location)</label>
                    <input className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-[#001b47]" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} required />
                </div>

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

                {/* รายละเอียดเพิ่มเติม */}
                <div className="flex flex-col">
                    <label className="text-[10px] uppercase font-bold text-gray-400 mb-1">รายละเอียดเพิ่มเติม (Description)</label>
                    <textarea
                        className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-[#001b47] min-h-[120px]"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                </div>

                {/* Featured */}
                <div className="flex items-center space-x-2 py-2">
                    <input type="checkbox" id="isFeatured" className="w-4 h-4 accent-[#001b47] cursor-pointer" checked={formData.isFeatured} onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })} />
                    <label htmlFor="isFeatured" className="text-sm font-medium text-gray-700 cursor-pointer">ทรัพย์แนะนำ (Featured)</label>
                </div>

                {/* ปุ่ม Action */}
                <div className="flex gap-4 pt-4">
                    <button type="button" onClick={() => router.back()} className="flex-1 py-4 border border-gray-200 rounded font-bold text-gray-500 hover:bg-gray-50 transition-all text-sm uppercase">
                        ยกเลิก
                    </button>
                    <button
                        type="submit"
                        disabled={isSaving}
                        className={`flex-[2] py-4 text-white font-bold rounded shadow-md transition-all text-sm uppercase tracking-widest ${isSaving ? 'bg-gray-400' : 'bg-[#001b47] hover:bg-[#002a6e] active:scale-[0.98]'}`}
                    >
                        {isSaving ? 'กำลังบันทึก...' : 'บันทึกการแก้ไข'}
                    </button>
                </div>
            </form>
        </div>
    )
}