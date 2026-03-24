"use client";

import React, { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useSession } from "next-auth/react";
import { FaFacebookF, FaLine } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi'; // นำเข้า Icon Email แบบ Modern

export default function PropertyDetailPage({ params }) {
    const { id } = use(params);
    const router = useRouter();
    const { data: session } = useSession();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);

    const isAdmin = !!session;

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const res = await fetch(`/api/properties/${id}`);
                if (!res.ok) throw new Error("Failed to fetch");
                const data = await res.json();
                setProperty(data);
            } catch (error) {
                console.error("Error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProperty();
    }, [id]);

    // --- 🛠️ ระบบ Dynamic Sharing (Facebook, LINE, Email) ---
    const handleShare = (platform) => {
        if (typeof window === 'undefined') return;

        const currentUrl = window.location.href;
        const encodedUrl = encodeURIComponent(currentUrl);
        const propertyTitle = property?.title || "Premium Property at NP68";
        const encodedTitle = encodeURIComponent(propertyTitle);

        let shareUrl = '';

        if (platform === 'facebook') {
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
            window.open(shareUrl, '_blank', 'width=600,height=450');
        } else if (platform === 'line') {
            shareUrl = `https://social-plugins.line.me/lineit/share?url=${encodedUrl}&text=${encodedTitle}`;
            window.open(shareUrl, '_blank', 'width=600,height=450');
        } else if (platform === 'email') {
            // แชร์ข้อมูลบ้านผ่าน Email แบบใส่เนื้อหาอัตโนมัติ
            shareUrl = `mailto:?subject=Check out this property: ${encodedTitle}&body=I thought you might be interested in this property on NP68 Property: ${encodedUrl}`;
            window.location.href = shareUrl;
        }
    };

    const handleDelete = async () => {
        if (confirm("⚠️ ยืนยันการลบประกาศนี้? ข้อมูลจะถูกลบถาวร")) {
            const res = await fetch(`/api/properties/${id}`, { method: 'DELETE' });
            if (res.ok) {
                alert("ลบข้อมูลสำเร็จ");
                router.push('/');
                router.refresh();
            }
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center font-prompt text-gray-400 animate-pulse text-xl">กำลังโหลดข้อมูล...</div>;
    if (!property) return <div className="min-h-screen flex items-center justify-center font-prompt text-heading text-xl">ไม่พบข้อมูลทรัพย์สิน</div>;

    return (
        <div className="bg-bg-light min-h-screen font-prompt pb-20">
            <div className="max-w-7xl mx-auto bg-white shadow-sm overflow-hidden min-h-screen">

                {/* 1. Hero Image Section */}
                <div className="relative w-full h-[400px] md:h-[650px] bg-gray-100">
                    {property.images && property.images.length > 0 ? (
                        <Image
                            src={property.images[0]}
                            alt={property.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-300">ไม่มีรูปภาพประกอบ</div>
                    )}

                    {/* Status Badge */}
                    <div className="absolute top-8 left-8">
                        <span className="bg-action text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-2xl tracking-widest uppercase">
                            {property.status === 'Sale' ? 'ขาย / FOR SALE' : 'เช่า / FOR RENT'}
                        </span>
                    </div>
                </div>

                {/* 2. Content Section */}
                <div className="p-6 md:p-16 lg:px-24">

                    {/* Title, Price, and Share Group */}
                    <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b border-border-light pb-12">
                        <div className="flex-1 space-y-4">
                            <h1 className="text-3xl md:text-5xl font-bold text-heading leading-[1.2]">
                                {property.title}
                            </h1>
                            <div className="flex items-center text-body gap-2 text-lg md:text-xl font-light">
                                <span className="text-action text-2xl">📍</span> {property.location} <span className="text-gray-300 mx-2">|</span> {property.zone}
                            </div>
                        </div>

                        <div className="w-full md:w-auto text-left md:text-right bg-bg-light p-8 rounded-3xl border border-border-light md:bg-transparent md:p-0 md:border-0">
                            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-[0.3em] mb-2">เสนอราคาที่</p>
                            <p className="text-4xl md:text-5xl font-bold text-action">
                                ฿{property.price?.toLocaleString()}
                            </p>

                            {/* ✅ Share Buttons: เพิ่มช่องทาง Email และปรับดีไซน์ให้หรูหรา */}
                            <div className="flex md:justify-end gap-3 mt-8 pt-6 border-t border-border-light md:border-0 md:pt-0">
                                <button
                                    onClick={() => handleShare('facebook')}
                                    className="p-3.5 rounded-2xl bg-white border border-border-light text-heading hover:bg-[#1877F2] hover:text-white transition-all shadow-sm active:scale-95"
                                    title="Share on Facebook"
                                >
                                    <FaFacebookF className="text-sm" />
                                </button>
                                <button
                                    onClick={() => handleShare('line')}
                                    className="p-3.5 rounded-2xl bg-white border border-border-light text-heading hover:bg-[#06C755] hover:text-white transition-all shadow-sm active:scale-95"
                                    title="Share on LINE"
                                >
                                    <FaLine className="text-lg" />
                                </button>
                                <button
                                    onClick={() => handleShare('email')}
                                    className="p-3.5 rounded-2xl bg-white border border-border-light text-heading hover:bg-action hover:text-white hover:border-action transition-all shadow-sm active:scale-95"
                                    title="Share via Email"
                                >
                                    <HiOutlineMail className="text-xl" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 mt-12 bg-white rounded-3xl border border-border-light overflow-hidden shadow-sm">
                        <div className="p-8 md:p-10 text-center border-r border-b md:border-b-0 border-border-light">
                            <p className="text-gray-400 text-[10px] uppercase mb-3 font-bold tracking-widest">พื้นที่ใช้สอย</p>
                            <p className="font-bold text-heading text-2xl md:text-3xl">{property.sqm} <span className="text-sm font-normal text-body">ตร.ม.</span></p>
                        </div>
                        <div className="p-8 md:p-10 text-center border-r border-b md:border-b-0 border-border-light">
                            <p className="text-gray-400 text-[10px] uppercase mb-3 font-bold tracking-widest">ห้องนอน</p>
                            <p className="font-bold text-heading text-2xl md:text-3xl">{property.beds} <span className="text-sm font-normal text-body">ห้อง</span></p>
                        </div>
                        <div className="p-8 md:p-10 text-center border-r border-border-light">
                            <p className="text-gray-400 text-[10px] uppercase mb-3 font-bold tracking-widest">ห้องน้ำ</p>
                            <p className="font-bold text-heading text-2xl md:text-3xl">{property.baths} <span className="text-sm font-normal text-body">ห้อง</span></p>
                        </div>
                        <div className="p-8 md:p-10 text-center">
                            <p className="text-gray-400 text-[10px] uppercase mb-3 font-bold tracking-widest">ที่จอดรถ</p>
                            <p className="font-bold text-heading text-2xl md:text-3xl">{property.cars} <span className="text-sm font-normal text-body">คัน</span></p>
                        </div>
                    </div>

                    {/* Description Section */}
                    <div className="mt-16 md:mt-24 max-w-4xl">
                        <h3 className="text-2xl font-bold text-heading mb-10 flex items-center tracking-tight">
                            <span className="w-1.5 h-8 bg-action mr-5 rounded-full"></span>
                            รายละเอียดเพิ่มเติม
                        </h3>
                        <div className="text-body leading-[2] whitespace-pre-line text-lg font-light">
                            {property.description || "ไม่มีรายละเอียดเพิ่มเติม"}
                        </div>
                    </div>

                    {/* Admin Actions */}
                    {isAdmin && (
                        <div className="mt-24 pt-12 border-t border-border-light flex flex-col md:flex-row gap-5">
                            <button onClick={() => router.push(`/admin/edit-property/${id}`)} className="flex-1 bg-heading text-white px-8 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl shadow-gray-200">
                                ✏️ แก้ไขข้อมูลทรัพย์สินนี้
                            </button>
                            <button onClick={handleDelete} className="flex-1 bg-white text-red-500 border-2 border-red-50 px-8 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-red-50 transition-all">
                                🗑️ ลบประกาศออกจากระบบ
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}