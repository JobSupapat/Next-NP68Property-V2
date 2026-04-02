'use client'
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaLine, FaWhatsapp, FaWeixin, FaPhoneAlt } from 'react-icons/fa'
import { IoClose } from "react-icons/io5";
import Swal from 'sweetalert2'; // ✅ นำมาใช้แจ้งเตือนการ Copy ID

export default function ContactSticky() {
    const [isOpen, setIsOpen] = useState(false);
    const [adminData, setAdminData] = useState(null);

    // ✅ ดึงข้อมูลแอดมินมาใช้ทันทีที่โหลดหน้าเว็บ
    useEffect(() => {
        const fetchAdmin = async () => {
            try {
                const res = await fetch('/api/public/admin');
                if (res.ok) {
                    const data = await res.json();
                    setAdminData(data);
                }
            } catch (error) {
                console.error("Sticky Contact Fetch Error:", error);
            }
        };
        fetchAdmin();
    }, []);

    // ถ้ายังโหลดไม่เสร็จ หรือไม่มีข้อมูล ไม่ต้องแสดงแถบ
    if (!adminData) return null;

    // ✅ ฟังก์ชันพิเศษสำหรับ WeChat: รวบคำสั่ง Copy + Open ให้อยู่ในก้อนเดียวเพื่อแก้ Permission Denied
    const handleWechatAction = () => {
        const wechatId = adminData.wechat;
        const wechatUrl = `weixin://dl/chat?${wechatId}`;

        // 1. สั่ง Copy ทันทีที่คลิก (Synchronous) เพื่อให้ Browser ยอมรับสิทธิ์
        try {
            navigator.clipboard.writeText(wechatId).then(() => {
                // 2. เมื่อ Copy สำเร็จ สั่งพุ่งไปที่ App ทันที
                window.location.assign(wechatUrl);

                // 3. แจ้งเตือนลูกค้าด้วย UI พรีเมียม
                Swal.fire({
                    title: 'WeChat ID Copied!',
                    text: `ID: ${wechatId} has been copied. You can paste it to search in WeChat.`,
                    icon: 'success',
                    timer: 2500,
                    showConfirmButton: false,
                    customClass: { popup: 'rounded-[2rem] font-prompt' }
                });
            }).catch(() => {
                // ถ้า Clipboard API ถูกบล็อกในบางเคส ให้สั่งเปิด App อย่างเดียว
                window.location.assign(wechatUrl);
            });
        } catch (err) {
            window.location.assign(wechatUrl);
        }
    };

    const contactLinks = [
        { name: 'Line', icon: <FaLine />, color: '#06C755', url: adminData.line },
        { name: 'WhatsApp', icon: <FaWhatsapp />, color: '#25D366', url: adminData.whatsapp },
        // ✅ WeChat แสดงชื่อปกติ แต่ใช้ Action พิเศษ
        { name: 'WeChat', icon: <FaWeixin />, color: '#09B83E', action: handleWechatAction },
        { name: 'Call Us', icon: <FaPhoneAlt />, color: '#1a1a1a', url: `tel:${adminData.phone}` },
    ];

    return (
        <>
            {/* 🟢 Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/60 z-[998] backdrop-blur-sm"
                    />
                )}
            </AnimatePresence>

            {/* 🟢 Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[2.5rem] z-[999] p-6 shadow-2xl md:max-w-md md:mx-auto font-prompt"
                    >
                        <div className="flex justify-between items-center mb-6 px-2">
                            <h3 className="text-xl font-bold text-heading text-[#D90429]">Contact Agent</h3>
                            <button onClick={() => setIsOpen(false)} className="p-2 bg-gray-100 rounded-full active:scale-90 transition-transform">
                                <IoClose size={24} />
                            </button>
                        </div>

                        <div className="space-y-3 pb-10">
                            {contactLinks.map((link, index) => (
                                link.action ? (
                                    <button
                                        key={index}
                                        onClick={link.action}
                                        className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl text-white font-bold transition-transform active:scale-95 shadow-lg shadow-gray-200"
                                        style={{ backgroundColor: link.color }}
                                    >
                                        <span className="text-2xl">{link.icon}</span>
                                        {link.name}
                                    </button>
                                ) : (
                                    <a
                                        key={index}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl text-white font-bold transition-transform active:scale-95 shadow-lg shadow-gray-200"
                                        style={{ backgroundColor: link.color }}
                                    >
                                        <span className="text-2xl">{link.icon}</span>
                                        {link.name}
                                    </a>
                                )
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* 🟢 Fixed Sticky Bar - Optimized for iPhone SE (375px) และปุ่มสีแดงเด่นชัด */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-100 px-3 sm:px-4 py-3 z-[997] shadow-[0_-10px_30px_rgba(0,0,0,0.08)] font-prompt">
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">

                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                        <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-action/20 shrink-0 shadow-sm">
                            <img
                                src={adminData.image || "/images/default-avatar.png"}
                                alt="Admin"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[9px] sm:text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">Agent</p>
                            <p className="text-[13px] sm:text-[15px] font-bold text-heading truncate leading-none">
                                {adminData.name}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsOpen(true)}
                        className="bg-[#D90429] hover:bg-black text-white px-3.5 sm:px-8 py-3.5 rounded-2xl font-bold text-[12px] sm:text-sm transition-all shadow-lg active:scale-95 shrink-0"
                    >
                        Contact Agent
                    </button>
                </div>
            </div>

            {/* 🛠️ Global Style Fix: ดัน Footer ขึ้นไม่ให้ปุ่มบังบน Mobile */}
            <style jsx global>{`
                footer { padding-bottom: 100px !important; }
                @media (min-width: 1024px) { footer { padding-bottom: 4rem !important; } }
                
                /* iPhone SE Fix: ปรับแต่งเพื่อให้ปุ่ม Contact Agent ไม่ล้นขอบขวา */
                @media (max-width: 380px) {
                    .fixed.bottom-0 .max-w-7xl { gap: 4px !important; }
                    .fixed.bottom-0 button { padding-left: 12px !important; padding-right: 12px !important; font-size: 11px !important; }
                }
            `}</style>
        </>
    )
}