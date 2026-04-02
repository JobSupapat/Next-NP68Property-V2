'use client'
import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import { FaTrashAlt, FaCloudUploadAlt, FaMapMarkerAlt, FaLock, FaUser, FaCalendarAlt, FaClock, FaPlus, FaPhoneAlt } from 'react-icons/fa';

export default function AddPropertyPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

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
        isPetFriendly: false,
        // Private Note States
        ownerName: '',
        ownerPhone: '',
        // ✅ เพิ่ม customerPhone และตั้งเวลาเริ่มต้นเป็น 13:00
        appointments: [{ customerName: '', customerPhone: '', appDate: '', appTime: '13:00' }]
    };

    const [formData, setFormData] = useState(initialFormState);
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [previewUrls, setPreviewUrls] = useState([]);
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
        if (files.length > 0) {
            setSelectedFiles(prev => [...prev, ...files]);
            const newUrls = files.map(file => URL.createObjectURL(file));
            setPreviewUrls(prev => [...prev, ...newUrls]);
        }
        e.target.value = null;
    };

    const removeSelectedFile = (index) => {
        URL.revokeObjectURL(previewUrls[index]);
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
        setPreviewUrls(prev => prev.filter((_, i) => i !== index));
    };

    // ✅ ฟังก์ชันเพิ่มนัดหมาย (ตั้งค่าเริ่มต้นเวลา 13:00)
    const addAppointment = () => {
        setFormData({
            ...formData,
            appointments: [...formData.appointments, { customerName: '', customerPhone: '', appDate: '', appTime: '13:00' }]
        });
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        const confirmResult = await Swal.fire({
            title: 'ยืนยันการบันทึก?',
            text: `ตรวจสอบข้อมูลให้เรียบร้อยก่อนส่ง`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#001b47',
            cancelButtonColor: '#d33',
            confirmButtonText: 'ยืนยันบันทึก',
            cancelButtonText: 'ยกเลิก',
            customClass: { popup: 'rounded-[2rem] font-prompt' }
        });

        if (!confirmResult.isConfirmed) return;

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

            const finalData = {
                title: formData.title,
                description: formData.description,
                price: Number(formData.price.replace(/,/g, "")),
                zone: formData.zone,
                location: formData.location,
                type: formData.type,
                status: formData.status,
                beds: Number(formData.beds),
                baths: Number(formData.baths),
                cars: Number(formData.cars),
                sqm: Number(formData.sqm),
                images: uploadedUrls,
                isFeatured: Boolean(formData.isFeatured),
                isPetFriendly: Boolean(formData.isPetFriendly),
                privateNote: {
                    ownerName: formData.ownerName,
                    ownerPhone: formData.ownerPhone,
                    // ✅ กรองเฉพาะนัดหมายที่มีชื่อลูกค้า
                    appointments: formData.appointments.filter(a => a.customerName.trim() !== "")
                }
            };

            const res = await fetch('/api/properties', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(finalData)
            });

            if (res.ok) {
                await Swal.fire({
                    title: 'บันทึกสำเร็จ!',
                    text: 'ข้อมูลถูกบันทึกพร้อม Private Note แล้ว',
                    icon: 'success',
                    timer: 2000,
                    showConfirmButton: false,
                    customClass: { popup: 'rounded-[2rem] font-prompt' }
                });
                router.push("/");
                router.refresh();
            } else {
                const errData = await res.json();
                throw new Error(errData.error || "บันทึกไม่สำเร็จ");
            }
        } catch (err) {
            Swal.fire('Error', err.message, 'error');
        } finally {
            setIsUploading(false);
        }
    }

    return (
        <div className="max-w-2xl mx-auto p-4 sm:p-8 bg-white shadow-lg my-6 sm:my-10 rounded-md border border-gray-100 font-prompt">
            <h1 className="text-xl sm:text-2xl font-bold mb-6 text-[#001b47] border-b pb-4 uppercase tracking-tighter">
                Add New Property
            </h1>
            <form onSubmit={handleSubmit} className="space-y-5">
                {/* ส่วนอัปโหลดรูปภาพ */}
                <div className="space-y-3">
                    <label className="text-[10px] uppercase font-bold text-gray-400 ml-1">Property Images (Unlimited)</label>
                    {previewUrls.length > 0 && (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-3">
                            {previewUrls.map((url, idx) => (
                                <div key={idx} className="relative aspect-square rounded-md overflow-hidden border border-gray-200 group">
                                    <img src={url} className="w-full h-full object-cover" alt="preview" />
                                    <button type="button" onClick={() => removeSelectedFile(idx)} className="absolute top-1 right-1 bg-black/50 text-white w-5 h-5 rounded-full text-[10px] flex items-center justify-center hover:bg-red-500">✕</button>
                                </div>
                            ))}
                        </div>
                    )}
                    <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 border-gray-300">
                        <FaCloudUploadAlt className="text-2xl text-gray-400 mb-1" />
                        <p className="text-xs text-gray-500 font-semibold">คลิกเพื่อเลือกรูปภาพ</p>
                        <input id="file-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" multiple />
                    </label>
                </div>

                <input className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-[#001b47]" placeholder="หัวข้อประกาศ" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative">
                        <input className="w-full p-3 border rounded text-sm outline-none pr-10 focus:ring-1 focus:ring-[#001b47]" type="text" placeholder="ราคา" value={formData.price} onChange={handlePriceChange} required />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400 italic">THB</span>
                    </div>
                    <input className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-[#001b47]" placeholder="โซน" value={formData.zone} onChange={(e) => setFormData({ ...formData, zone: e.target.value })} required />
                </div>
                <input className="w-full p-3 border rounded text-sm outline-none focus:ring-1 focus:ring-action" placeholder="Google Maps Link" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} required />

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

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['beds', 'baths', 'cars', 'sqm'].map((key) => (
                        <div key={key} className="flex flex-col">
                            <label className="text-[10px] uppercase font-bold text-gray-400 mb-1">{key}</label>
                            <input type="number" className="border p-2 rounded text-sm outline-none" value={formData[key]} onChange={(e) => setFormData({ ...formData, [key]: e.target.value })} />
                        </div>
                    ))}
                </div>

                <textarea className="w-full p-3 border rounded text-sm outline-none min-h-[150px]" placeholder="รายละเอียดเพิ่มเติม" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />

                {/* ✅ ส่วน Private Note (Admin Only) */}
                <div className="mt-8 pt-6 border-t-2 border-dashed border-gray-100 bg-gray-50/80 p-5 rounded-xl space-y-5">
                    <div className="flex items-center gap-2 mb-2">
                        <FaLock className="text-action text-xs" />
                        <h3 className="text-xs font-bold uppercase tracking-widest text-heading text-action">Private Note (Admin Only)</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase font-bold text-gray-400 ml-1">ชื่อเจ้าของทรัพย์</label>
                            <input className="p-3 border bg-white rounded text-sm outline-none focus:ring-1 focus:ring-action" placeholder="Owner Name" value={formData.ownerName} onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })} />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[9px] uppercase font-bold text-gray-400 ml-1">เบอร์โทรเจ้าของ</label>
                            <input className="p-3 border bg-white rounded text-sm outline-none focus:ring-1 focus:ring-action" placeholder="Owner Phone" value={formData.ownerPhone} onChange={(e) => setFormData({ ...formData, ownerPhone: e.target.value })} />
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-gray-200">
                        <div className="flex justify-between items-center">
                            <label className="text-[9px] uppercase font-bold text-gray-400">รายการนัดหมายลูกค้า ({formData.appointments.length})</label>
                            <button type="button" onClick={addAppointment} className="text-[10px] bg-action text-white px-3 py-1 rounded-full flex items-center gap-1 hover:bg-black transition-all">
                                <FaPlus size={8} /> เพิ่มนัดหมาย
                            </button>
                        </div>

                        {formData.appointments.map((appt, index) => (
                            <div key={index} className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm space-y-3 relative group">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="flex flex-col gap-1">
                                        <label className="text-[8px] font-bold text-gray-300 uppercase">ชื่อลูกค้าท่านที่ {index + 1}</label>
                                        <input className="w-full p-2 border-b text-sm outline-none focus:border-action" placeholder="ชื่อลูกค้า" value={appt.customerName} onChange={(e) => updateAppointment(index, 'customerName', e.target.value)} />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-[8px] font-bold text-gray-300 uppercase">เบอร์โทรลูกค้า</label>
                                        <div className="relative">
                                            <FaPhoneAlt size={9} className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-300" />
                                            <input className="w-full pl-4 p-2 border-b text-sm outline-none focus:border-action" placeholder="เบอร์โทรลูกค้า" value={appt.customerPhone} onChange={(e) => updateAppointment(index, 'customerPhone', e.target.value)} />
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="relative">
                                        <FaCalendarAlt className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-300 text-xs" />
                                        <input type="date" className="w-full pl-8 p-2 text-xs border rounded outline-none" value={appt.appDate} onChange={(e) => updateAppointment(index, 'appDate', e.target.value)} />
                                    </div>
                                    <div className="relative">
                                        <FaClock className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-300 text-xs" />
                                        <input type="time" className="w-full pl-8 p-2 text-xs border rounded outline-none" value={appt.appTime} onChange={(e) => updateAppointment(index, 'appTime', e.target.value)} />
                                    </div>
                                </div>
                                {formData.appointments.length > 1 && (
                                    <button type="button" onClick={() => removeAppointment(index)} className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                                        <FaTrashAlt size={8} />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex gap-6">
                    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={formData.isFeatured} onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })} /> Featured</label>
                    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={formData.isPetFriendly} onChange={(e) => setFormData({ ...formData, isPetFriendly: e.target.checked })} /> Pet Friendly🐾</label>
                </div>
                <button type="submit" disabled={isUploading} className="w-full py-4 bg-[#001b47] text-white font-bold rounded uppercase tracking-widest hover:bg-black transition-all">
                    {isUploading ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}
                </button>
            </form>
        </div>
    )
}