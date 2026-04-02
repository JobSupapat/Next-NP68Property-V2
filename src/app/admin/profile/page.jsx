'use client'
import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Swal from 'sweetalert2'
import { FaUserCircle, FaCamera, FaSave, FaLock } from 'react-icons/fa'

export default function ProfilePage() {
    const { data: session, status, update } = useSession();
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: '', // ✅ เพิ่มฟิลด์ name เข้าไปใน State
        image: '',
        description: '',
        phone: '',
        facebook: '',
        line: '',
        whatsapp: '',
        wechat: ''
    });

    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (status === "unauthenticated") router.push("/");
        if (status === "authenticated") fetchProfile();
    }, [status]);

    const fetchProfile = async () => {
        try {
            const res = await fetch('/api/admin/profile');
            const data = await res.json();
            if (data) {
                setFormData({
                    name: data.name || '', // ✅ ดึง name จาก MongoDB มาใส่ State
                    image: data.image || '',
                    description: data.description || '',
                    phone: data.phone || '',
                    facebook: data.facebook || '',
                    line: data.line || '',
                    whatsapp: data.whatsapp || '',
                    wechat: data.wechat || ''
                });
            }
        } catch (error) {
            console.error("Fetch profile error:", error);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            let imageUrl = formData.image;
            if (selectedFile) {
                const fData = new FormData();
                fData.append('file', selectedFile);
                const uploadRes = await fetch('/api/upload', { method: 'POST', body: fData });
                const uploadData = await uploadRes.json();
                imageUrl = uploadData.url;
            }

            const res = await fetch('/api/admin/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, image: imageUrl })
            });

            if (res.ok) {
                // ✅ อัปเดต Session ภายในเพื่อให้รูปใน Navbar เปลี่ยนทันที
                await update();

                await Swal.fire({
                    title: 'สำเร็จ!',
                    text: 'อัปเดตโปรไฟล์เรียบร้อย ระบบกำลังนำคุณไปที่หน้าแรก',
                    icon: 'success',
                    timer: 2000,
                    showConfirmButton: false,
                    customClass: { popup: 'rounded-[2rem] font-prompt' }
                });

                // ✅ 1. Redirect ไปหน้า Homepage ตามสั่ง
                router.push('/');
            }
        } catch (err) {
            Swal.fire('Error', 'บันทึกข้อมูลล้มเหลว', 'error');
        } finally {
            setIsSaving(false);
        }
    };

    if (status === "loading") return <div className="text-center py-20 font-prompt">Loading Profile...</div>;

    return (
        <main className="max-w-2xl mx-auto p-4 sm:p-6 font-prompt pt-10 pb-20">
            <h1 className="text-2xl font-bold mb-8 text-heading border-b pb-4 uppercase tracking-tighter text-center">Admin Master Profile</h1>

            <form onSubmit={handleSave} className="space-y-6">
                {/* Image Section */}
                <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-border-light flex flex-col items-center">
                    <div className="relative mb-4">
                        <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-100">
                            {previewUrl ? (
                                <img src={previewUrl} className="w-full h-full object-cover" />
                            ) : formData.image ? (
                                <img src={formData.image} className="w-full h-full object-cover" />
                            ) : (
                                <FaUserCircle className="w-full h-full text-gray-300" />
                            )}
                        </div>
                        <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-action text-white p-3 rounded-full cursor-pointer shadow-md active:scale-90 transition-transform">
                            <FaCamera size={14} />
                            <input id="avatar-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                        </label>
                    </div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Profile Picture</p>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-xl border border-border-light space-y-4">

                    {/* ✅ เพิ่มช่อง Name (Editable) */}
                    <div>
                        <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Display Name</label>
                        <input
                            className="w-full p-4 bg-bg-light border border-border-light rounded-2xl outline-none focus:ring-1 focus:ring-action text-sm font-bold"
                            value={formData.name || ""}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    {/* Description - Editable */}
                    <div>
                        <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Self Description</label>
                        <textarea
                            className="w-full p-4 bg-bg-light border border-border-light rounded-2xl outline-none focus:ring-1 focus:ring-action min-h-[100px] text-sm"
                            value={formData.description || ""}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Phone - Locked */}
                        <div>
                            <label className="text-[10px] font-bold text-gray-400 uppercase ml-2 flex items-center gap-1">
                                Phone Number <FaLock className="text-[8px]" />
                            </label>
                            <input
                                className="w-full p-4 bg-gray-50 border border-border-light rounded-2xl text-sm text-gray-400 cursor-not-allowed font-medium"
                                value={formData.phone || ""}
                                readOnly
                            />
                        </div>
                        {/* Line - Locked */}
                        <div>
                            <label className="text-[10px] font-bold text-gray-400 uppercase ml-2 flex items-center gap-1">
                                Line ID (Link) <FaLock className="text-[8px]" />
                            </label>
                            <input
                                className="w-full p-4 bg-gray-50 border border-border-light rounded-2xl text-sm text-gray-400 cursor-not-allowed font-medium"
                                value={formData.line || ""}
                                readOnly
                            />
                        </div>
                    </div>

                    {/* Socials - Locked */}
                    <div className="space-y-4">
                        {['facebook', 'whatsapp', 'wechat'].map((field) => (
                            <div key={field}>
                                <label className="text-[10px] font-bold text-gray-400 uppercase ml-2 flex items-center gap-1">
                                    {field} <FaLock className="text-[8px]" />
                                </label>
                                <input
                                    className="w-full p-4 bg-gray-50 border border-border-light rounded-2xl text-sm text-gray-400 cursor-not-allowed font-medium"
                                    value={formData[field] || ""}
                                    readOnly
                                />
                            </div>
                        ))}
                    </div>

                    <button
                        type="submit"
                        disabled={isSaving}
                        className="w-full py-5 bg-action text-white rounded-2xl font-bold shadow-lg hover:bg-action-hover transition-all mt-4 flex items-center justify-center gap-2"
                    >
                        <FaSave /> {isSaving ? 'SAVING...' : 'SAVE ALL CHANGES'}
                    </button>
                </div>
            </form>
        </main>
    );
}