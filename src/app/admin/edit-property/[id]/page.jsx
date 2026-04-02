'use client'
import React, { use, useState, useEffect } from 'react'
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import { FaLock, FaUser, FaCalendarAlt, FaClock, FaPlus, FaTrashAlt } from 'react-icons/fa';

export default function EditPropertyPage({ params }) {
    const { id } = use(params);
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
        isFeatured: false,
        isPetFriendly: false,
        ownerName: '',
        ownerPhone: '',
        // ✅ เปลี่ยนเป็น Array ของนัดหมาย
        appointments: []
    });

    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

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
                    const formattedPrice = data.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

                    setFormData({
                        ...data,
                        price: formattedPrice,
                        ownerName: data.privateNote?.ownerName || '',
                        ownerPhone: data.privateNote?.ownerPhone || '',
                        // ✅ ดึงลิสต์นัดหมายลูกค้าทั้งหมดมาแสดง
                        appointments: data.privateNote?.appointments || []
                    });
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

    const addAppointment = () => {
        setFormData({ ...formData, appointments: [...formData.appointments, { customerName: '', appDate: '', appTime: '' }] });
    };

    const removeAppointment = (index) => {
        const updated = formData.appointments.filter((_, i) => i !== index);
        setFormData({ ...formData, appointments: updated });
    };

    const updateAppointment = (index, field, value) => {
        const updated = [...formData.appointments];
        updated[index][field] = value;
        setFormData({ ...formData, appointments: updated });
    };

    const handlePriceChange = (e) => {
        const val = e.target.value;
        const number = val.replace(/,/g, "").replace(/\D/g, "");
        const formatted = number.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        setFormData({ ...formData, price: formatted });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const finalData = {
                ...formData,
                price: Number(formData.price.replace(/,/g, "")),
                beds: Number(formData.beds),
                baths: Number(formData.baths),
                cars: Number(formData.cars),
                sqm: Number(formData.sqm),
                privateNote: {
                    ownerName: formData.ownerName,
                    ownerPhone: formData.ownerPhone,
                    // ✅ กรองเฉพาะนัดหมายที่มีชื่อลูกค้า
                    appointments: formData.appointments.filter(a => a.customerName.trim() !== "")
                }
            };

            const res = await fetch(`/api/properties/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(finalData)
            });

            if (res.ok) {
                await Swal.fire({
                    title: 'แก้ไขสำเร็จ!',
                    icon: 'success',
                    timer: 1500,
                    showConfirmButton: false,
                    customClass: { popup: 'rounded-[2rem] font-prompt' }
                });
                router.push(`/property/${id}`);
                router.refresh();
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
                {/* ข้อมูลพื้นฐานเดิม */}
                <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 mb-1">หัวข้อประกาศ (Title)</label>
                    <input className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-[#001b47]" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                </div>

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

                <div className="grid grid-cols-2 gap-4">
                    <select className="border p-3 rounded bg-white text-sm" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                        <option value="House">House</option>
                        <option value="Condo">Condo</option>
                        <option value="Land">Land</option>
                    </select>
                    <select className="border p-3 rounded bg-white text-sm" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                        <option value="Sale">For Sale</option>
                        <option value="Rent">For Rent</option>
                        <option value="Sale & Rent">For Sale & Rent</option>
                    </select>
                </div>

                {/* ✅ ส่วน Private Note - สำหรับการแก้ไขลูกค้าหลายคน */}
                <div className="mt-8 pt-6 border-t-2 border-dashed border-gray-100 bg-gray-50/80 p-5 rounded-xl space-y-5">
                    <div className="flex items-center gap-2 mb-2">
                        <FaLock className="text-action text-xs" />
                        <h3 className="text-xs font-bold uppercase tracking-widest text-action">Private Note (Admin Only)</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-gray-200">
                        <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase font-bold text-gray-400 ml-1">ชื่อเจ้าของทรัพย์</label>
                            <input className="p-3 border bg-white rounded text-sm outline-none focus:ring-1 focus:ring-action" value={formData.ownerName} onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })} />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase font-bold text-gray-400 ml-1">เบอร์โทรเจ้าของ</label>
                            <input className="p-3 border bg-white rounded text-sm outline-none focus:ring-1 focus:ring-action" value={formData.ownerPhone} onChange={(e) => setFormData({ ...formData, ownerPhone: e.target.value })} />
                        </div>
                    </div>

                    <div className="space-y-4 pt-2">
                        <div className="flex justify-between items-center">
                            <label className="text-[10px] uppercase font-bold text-gray-400">รายการนัดหมายลูกค้า ({formData.appointments.length})</label>
                            <button type="button" onClick={addAppointment} className="text-[10px] bg-action text-white px-3 py-1 rounded-full flex items-center gap-1 hover:bg-black transition-all">
                                <FaPlus size={8} /> เพิ่มนัดหมาย
                            </button>
                        </div>

                        {formData.appointments.map((appt, idx) => (
                            <div key={idx} className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm relative group space-y-3">
                                <div className="flex flex-col">
                                    <label className="text-[8px] font-bold text-gray-300 uppercase mb-1">ลูกค้าท่านที่ {idx + 1}</label>
                                    <input className="w-full p-2 border-b text-sm outline-none focus:border-action" placeholder="ชื่อลูกค้า" value={appt.customerName} onChange={(e) => updateAppointment(idx, 'customerName', e.target.value)} />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="relative">
                                        <FaCalendarAlt className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-300 text-xs" />
                                        <input type="date" className="w-full pl-8 p-2 text-xs border rounded outline-none" value={appt.appDate} onChange={(e) => updateAppointment(idx, 'appDate', e.target.value)} />
                                    </div>
                                    <div className="relative">
                                        <FaClock className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-300 text-xs" />
                                        <input type="time" className="w-full pl-8 p-2 text-xs border rounded outline-none" value={appt.appTime} onChange={(e) => updateAppointment(idx, 'appTime', e.target.value)} />
                                    </div>
                                </div>
                                <button type="button" onClick={() => removeAppointment(idx)} className="absolute -top-2 -right-2 bg-red-500 text-white p-1.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                                    <FaTrashAlt size={10} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center space-x-2 py-2">
                    <input type="checkbox" id="isFeatured" className="w-4 h-4 accent-[#001b47]" checked={formData.isFeatured} onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })} />
                    <label htmlFor="isFeatured" className="text-sm font-medium text-gray-700">ทรัพย์แนะนำ (Featured)</label>
                </div>

                <div className="flex gap-4 pt-4">
                    <button type="button" onClick={() => router.back()} className="flex-1 py-4 border border-gray-200 rounded font-bold text-gray-500 hover:bg-gray-50 transition-all text-sm uppercase">ยกเลิก</button>
                    <button type="submit" disabled={isSaving} className={`flex-[2] py-4 text-white font-bold rounded shadow-md transition-all text-sm uppercase tracking-widest ${isSaving ? 'bg-gray-400' : 'bg-[#001b47] hover:bg-[#002a6e] active:scale-[0.98]'}`}>{isSaving ? 'กำลังบันทึก...' : 'บันทึกการแก้ไข'}</button>
                </div>
            </form>
        </div>
    )
}