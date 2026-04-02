"use client";

import React, { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useSession } from "next-auth/react";
import { FaBed, FaBath, FaCar, FaRulerCombined, FaMapMarkerAlt, FaLock, FaPhoneAlt, FaUserEdit, FaCalendarAlt, FaClock, FaUser } from 'react-icons/fa';
import Swal from 'sweetalert2';

// Swiper Integration
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';
import 'swiper/css/free-mode';

export default function PropertyDetailPage({ params }) {
    const { id } = use(params);
    const router = useRouter();
    const { data: session } = useSession();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [thumbsSwiper, setThumbsSwiper] = useState(null);

    const isAdmin = !!session;
    const GOOGLE_MAPS_API_KEY = "AIzaSyB-Z1OYGFNZ5TpZmZl7ZwYXJcoQ82xTfvQ";

    useEffect(() => {
        if (!id) return;
        const fetchProperty = async () => {
            try {
                const res = await fetch(`/api/properties/${id}`, { cache: 'no-store' });
                if (!res.ok) throw new Error("Failed to fetch");
                const data = await res.json();
                setProperty(data);
            } catch (error) {
                console.error("Fetch Error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProperty();
    }, [id]);

    const handleDelete = async () => {
        const result = await Swal.fire({
            title: 'ยืนยันการลบประกาศ?',
            text: "ข้อมูลนี้จะถูกลบถาวร!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#D90429',
            cancelButtonColor: '#1a1a1a',
            confirmButtonText: 'ยืนยัน ลบข้อมูล',
            customClass: { popup: 'rounded-[2rem] font-prompt' }
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`/api/properties/${id}`, { method: 'DELETE' });
                if (res.ok) {
                    await Swal.fire('ลบสำเร็จ!', '', 'success');
                    router.push('/');
                    router.refresh();
                }
            } catch (error) {
                Swal.fire('Error', 'ไม่สามารถลบข้อมูลได้', 'error');
            }
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center font-prompt text-gray-400 animate-pulse text-xl">กำลังโหลด...</div>;
    if (!property) return <div className="min-h-screen flex items-center justify-center font-prompt text-heading text-xl">ไม่พบข้อมูล</div>;

    return (
        <div className="bg-bg-light min-h-screen font-prompt pb-20">
            <div className="max-w-7xl mx-auto bg-white shadow-sm overflow-hidden min-h-screen -mt-5">

                {/* Hero Gallery Section */}
                <div className="relative w-full px-4 pt-4 md:px-0 md:pt-0">
                    <div className="space-y-2">
                        <div className="relative w-full h-auto aspect-video md:aspect-auto md:h-[650px] bg-gray-50 overflow-hidden rounded-[2rem] md:rounded-none shadow-sm md:shadow-none">
                            {property.images && property.images.length > 0 ? (
                                <Swiper
                                    modules={[Navigation, Pagination, Thumbs]}
                                    navigation={true}
                                    thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                                    pagination={{ type: 'fraction', className: "!text-white !font-bold !bg-black/30 !w-auto !px-4 !py-1 !rounded-full !bottom-4 !text-xs" }}
                                    loop={property.images.length > 1}
                                    className="w-full h-full detail-swiper"
                                >
                                    {property.images.map((img, index) => (
                                        <SwiperSlide key={index} className="flex items-center justify-center bg-gray-50">
                                            <img src={img} alt={`${property.title}`} className="w-full h-full object-cover md:object-contain" />
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            ) : (
                                <div className="flex items-center justify-center py-20 text-gray-300 text-sm">ไม่มีรูปภาพ</div>
                            )}

                            <div className="absolute top-4 left-4 z-20">
                                <span className="bg-action text-white px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest shadow-2xl">
                                    {property.status}
                                </span>
                            </div>
                        </div>

                        {property.images && property.images.length > 1 && (
                            <div className="px-1 md:px-24 md:py-4 bg-white border-b border-gray-50">
                                <Swiper
                                    onSwiper={setThumbsSwiper}
                                    spaceBetween={8}
                                    slidesPerView={4.5}
                                    freeMode={true}
                                    watchSlidesProgress={true}
                                    modules={[FreeMode, Navigation, Thumbs]}
                                    className="thumbs-swiper-container"
                                >
                                    {property.images.map((img, index) => (
                                        <SwiperSlide key={index} className="cursor-pointer py-1">
                                            <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-transparent transition-all thumb-item">
                                                <img src={img} className="w-full h-full object-cover" alt="thumbnail" />
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        )}
                    </div>
                </div>

                {/* 🔒 [ADMIN SECTION] Multiple Appointments Support - Compact Layout */}
                {isAdmin && (
                    <div className="mx-4 md:mx-16 lg:mx-24 mt-10 p-5 md:p-6 bg-slate-900 text-white rounded-[2rem] shadow-2xl border-4 border-action/20">
                        <div className="flex items-center justify-between mb-5 border-b border-white/10 pb-3">
                            <div className="flex items-center gap-2">
                                <div className="bg-action p-1.5 rounded-full">
                                    <FaLock className="text-white text-[10px]" />
                                </div>
                                <h2 className="text-sm md:text-base font-bold uppercase tracking-widest text-white">Internal Private Note</h2>
                            </div>
                            <button
                                onClick={() => router.push(`/admin/edit-property/${id}`)}
                                className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-full text-[9px] font-bold transition-all border border-white/10 active:scale-95"
                            >
                                <FaUserEdit /> EDIT NOTE / LIST
                            </button>
                        </div>

                        <div className="flex flex-col lg:flex-row gap-4">
                            {/* ข้อมูลเจ้าของ */}
                            <div className="w-full lg:w-1/3 bg-white/5 p-4 rounded-2xl border border-white/5 h-fit">
                                <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mb-2 border-b border-white/5 pb-1">Property Owner</p>
                                <div className="space-y-2">
                                    <p className="text-sm font-medium leading-none">{property.privateNote?.ownerName || "ไม่ระบุชื่อ"}</p>
                                    <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-xl">
                                        <p className="text-sm font-mono font-bold text-action">{property.privateNote?.ownerPhone || "-"}</p>
                                        {property.privateNote?.ownerPhone && (
                                            <a href={`tel:${property.privateNote.ownerPhone}`} className="bg-green-500 hover:bg-green-600 p-2 rounded-full transition-all active:scale-90 shadow-md">
                                                <FaPhoneAlt className="text-white text-[10px]" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* รายการนัดหมาย (Optimized for Mobile) */}
                            <div className="flex-1 bg-white/5 p-4 rounded-2xl border border-white/5">
                                <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mb-3 border-b border-white/5 pb-1 flex justify-between">
                                    <span>Appointments Schedule</span>
                                    <span>{property.privateNote?.appointments?.length || 0} Clients</span>
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[300px] md:max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                                    {property.privateNote?.appointments && property.privateNote.appointments.length > 0 ? (
                                        property.privateNote.appointments.map((appt, idx) => (
                                            <div key={idx} className="flex flex-col bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-all gap-2 relative">
                                                {/* Header: ชื่อลูกค้า + เบอร์โทร (ขยายฟอนต์เบอร์โทรตามสั่ง) */}
                                                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                                                    <div className="flex items-center gap-2 min-w-0">
                                                        <div className="w-5 h-5 bg-action text-white text-[9px] rounded-full flex items-center justify-center font-bold shrink-0">{idx + 1}</div>
                                                        <p className="text-xs font-bold truncate text-white/90">{appt.customerName || "ไม่ระบุชื่อ"}</p>
                                                    </div>
                                                    {appt.customerPhone && (
                                                        <a href={`tel:${appt.customerPhone}`} className="bg-green-500 hover:bg-green-600 px-3 py-1.5 rounded-md transition-all active:scale-95 flex items-center gap-1.5 shadow-sm">
                                                            <FaPhoneAlt className="text-white text-[10px]" />
                                                            <span className="text-[12px] font-mono font-bold text-white tracking-wider">{appt.customerPhone}</span>
                                                        </a>
                                                    )}
                                                </div>

                                                {/* Footer: วันที่และเวลา */}
                                                <div className="flex items-center gap-4 text-[10px] text-gray-400">
                                                    <div className="flex items-center gap-1.5">
                                                        <FaCalendarAlt size={9} className="text-action" />
                                                        <span className="whitespace-nowrap">{appt.appDate || "-"}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5 border-l border-white/10 pl-3">
                                                        <FaClock size={9} className="text-action" />
                                                        <span>{appt.appTime || "-"}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-center py-6 text-gray-500 text-[11px] italic col-span-full">ยังไม่มีข้อมูลการนัดหมาย</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="p-6 md:p-16 lg:px-24">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
                        <div className="flex-1">
                            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-heading leading-tight uppercase tracking-tighter">{property.title}</h1>
                        </div>
                        <div className="w-full md:w-auto text-left md:text-right bg-bg-light p-6 md:p-0 md:bg-transparent rounded-3xl border border-border-light md:border-0">
                            <p className="text-[11px] text-gray-400 uppercase font-bold tracking-[0.3em] mb-1">เสนอราคาที่</p>
                            <p className="text-3xl md:text-5xl font-bold text-action">฿{property.price?.toLocaleString()}</p>
                        </div>
                    </div>

                    {/* Interactive Map */}
                    <div className="w-full mb-12 border-t border-border-light pt-12">
                        <div className="w-full h-[250px] md:h-[450px] rounded-[2rem] overflow-hidden border border-border-light shadow-inner grayscale-[0.6] hover:grayscale-0 transition-all duration-700 bg-gray-50">
                            <iframe width="100%" height="100%" style={{ border: 0 }} loading="lazy" allowFullScreen src={`https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAPS_API_KEY}&q=${encodeURIComponent(property.location)}`}></iframe>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 mt-8 md:mt-12 bg-white rounded-3xl border border-border-light overflow-hidden shadow-sm">
                        <div className="p-6 md:p-10 text-center border-r border-b md:border-b-0 border-border-light flex flex-col items-center gap-3">
                            <FaRulerCombined className="text-action text-2xl md:text-3xl" />
                            <p className="font-bold text-heading text-xl md:text-3xl">{property.sqm} <span className="text-xs md:text-sm font-normal text-body">sq.m.</span></p>
                        </div>
                        <div className="p-6 md:p-10 text-center border-r border-b md:border-b-0 border-border-light flex flex-col items-center gap-3">
                            <FaBed className="text-action text-2xl md:text-3xl" />
                            <p className="font-bold text-heading text-xl md:text-3xl">{property.beds} <span className="text-xs md:text-sm font-normal text-body">rooms.</span></p>
                        </div>
                        <div className="p-6 md:p-10 text-center border-r border-border-light flex flex-col items-center justify-center gap-3">
                            <FaBath className="text-action text-2xl md:text-3xl" />
                            <p className="font-bold text-heading text-xl md:text-3xl">{property.baths} <span className="text-xs md:text-sm font-normal text-body">rooms.</span></p>
                        </div>
                        <div className="p-6 md:p-10 text-center flex flex-col items-center justify-center gap-3">
                            <FaCar className="text-action text-2xl md:text-3xl" />
                            <p className="font-bold text-heading text-xl md:text-3xl">{property.cars} <span className="text-xs md:text-sm font-normal text-body">cars</span></p>
                        </div>
                    </div>

                    <div className="mt-12 md:mt-24 max-w-4xl">
                        <h3 className="text-xl md:text-2xl font-bold text-heading mb-6 md:mb-10 flex items-center tracking-tight uppercase"><span className="w-1.5 h-6 md:h-8 bg-action mr-4 md:mr-5 rounded-full"></span>รายละเอียดเพิ่มเติม</h3>
                        <div className="text-body leading-relaxed md:leading-[2] whitespace-pre-line text-base md:text-lg font-light">{property.description || "ไม่มีรายละเอียดเพิ่มเติม"}</div>
                    </div>

                    {isAdmin && (
                        <div className="mt-16 md:mt-24 pt-8 md:pt-12 border-t border-border-light flex flex-col md:flex-row gap-4 md:gap-5">
                            <button onClick={() => router.push(`/admin/edit-property/${id}`)} className="flex-1 bg-heading text-white px-6 py-4 md:px-8 md:py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl text-sm md:text-base uppercase tracking-widest">✏️ แก้ไขข้อมูล</button>
                            <button onClick={handleDelete} className="flex-1 bg-white text-red-400 border-2 border-red-100 px-6 py-4 md:px-8 md:py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-red-50 hover:border-red-200 transition-all text-sm md:text-base uppercase tracking-widest">🗑️ ลบประกาศ</button>
                        </div>
                    )}
                </div>
            </div>

            <style jsx global>{`
                /* ปุ่มลูกศรหน้าจอปกติ */
                .detail-swiper .swiper-button-next, .detail-swiper .swiper-button-prev { 
                    color: white !important; 
                    background: rgba(0,0,0,0.2); 
                    width: 40px !important; 
                    height: 40px !important; 
                    border-radius: 50%; 
                }
                .detail-swiper .swiper-button-next::after, .detail-swiper .swiper-button-prev::after {
                    font-size: 18px !important;
                }

                /* 📱 ปรับแต่งลูกศรเฉพาะหน้าจอโมบาย (เล็กลง 50%) */
                @media (max-width: 768px) {
                    .detail-swiper .swiper-button-next, .detail-swiper .swiper-button-prev { 
                        width: 24px !important; 
                        height: 24px !important;
                        background: rgba(0,0,0,0.4); /* เข้มขึ้นนิดนึงให้เห็นชัด */
                    }
                    .detail-swiper .swiper-button-next::after, .detail-swiper .swiper-button-prev::after {
                        font-size: 10px !important; /* ลดขนาด Icon */
                    }
                    .detail-swiper .swiper-button-next { right: 10px !important; }
                    .detail-swiper .swiper-button-prev { left: 10px !important; }
                }

                .thumbs-swiper-container .swiper-slide-thumb-active .thumb-item { border-color: #e36c2f !important; opacity: 1; transform: scale(1.05); }
                .thumbs-swiper-container .thumb-item { opacity: 0.5; border: 2px solid transparent; transition: all 0.3s ease; }
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #e36c2f; border-radius: 10px; }
            `}</style>
        </div>
    );
}