"use client";
import Link from 'next/link';
import { IoMdClose } from 'react-icons/io';
import { FaSignOutAlt, FaPlusCircle, FaUserCircle, FaImage } from 'react-icons/fa';
import { signOut } from "next-auth/react";

const UserMenu = ({ isOpen, onClose, session }) => {
    if (!isOpen || !session) return null;

    return (
        <div className="fixed inset-0 z-[110] flex flex-col">
            {/* Sidebar Content - สไลด์ลงมาจากด้านบนแบบเต็มจอ */}
            <div className="w-full bg-white h-full shadow-2xl animate-[slide-down_0.4s_ease-out] flex flex-col font-prompt">

                {/* Header Section - ปรับ Padding ให้เล็กลงเพื่อประหยัดพื้นที่ */}
                <div className="flex items-center justify-between p-4 sm:p-6 border-b border-border-light bg-primary text-white">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center border border-white/30 overflow-hidden">
                            {session.user.image ? (
                                <img src={session.user.image} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <FaUserCircle className="text-xl" />
                            )}
                        </div>
                        <div>
                            <p className="text-[10px] uppercase text-gray-300 font-bold leading-none mb-1">Admin Panel</p>
                            <p className="text-sm font-bold tracking-wide">{session.user.name}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-white text-3xl p-1">
                        <IoMdClose />
                    </button>
                </div>

                {/* Admin Menu List - ปรับระยะห่าง Gap และ Padding ให้กระชับขึ้น */}
                <div className="flex-1 overflow-y-auto bg-bg-light p-4 sm:p-6 custom-scrollbar">
                    <p className="text-[11px] font-bold text-action uppercase tracking-[0.2em] mb-4">Management Systems</p>

                    <ul className="grid grid-cols-1 gap-3 sm:gap-4">
                        <li>
                            <Link href="/admin/profile" onClick={onClose} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border-light text-heading font-bold hover:border-action transition-all">
                                <FaUserCircle className="text-action text-xl" />
                                <span className="uppercase text-xs sm:text-sm tracking-tight">Setting Profile (Avatar)</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="/admin/hero-manager" onClick={onClose} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border-light text-heading font-bold hover:border-action transition-all">
                                <FaImage className="text-action text-xl" />
                                <span className="uppercase text-xs sm:text-sm tracking-tight">Manage Hero Slider Image</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="/admin/add-property" onClick={onClose} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border-light text-heading font-bold hover:border-action transition-all">
                                <FaPlusCircle className="text-gray-400 text-xl" />
                                <span className="uppercase text-xs sm:text-sm tracking-tight">Add New Property</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="/admin/add-portfolio" onClick={onClose} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border-light text-heading font-bold hover:border-action transition-all">
                                <FaPlusCircle className="text-gray-400 text-xl" />
                                <span className="uppercase text-xs sm:text-sm tracking-tight">Add New Portfolio</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="/admin/add-blog" onClick={onClose} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border-light text-heading font-bold hover:border-action transition-all">
                                <FaPlusCircle className="text-gray-400 text-xl" />
                                <span className="uppercase text-xs sm:text-sm tracking-tight">Write New Blog</span>
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Logout Button Footer - ✅ เพิ่ม Padding Bottom เพื่อหลบ ContactSticky */}
                <div className="p-4 sm:p-6 bg-white border-t border-border-light pb-24 sm:pb-10">
                    <button
                        onClick={() => signOut({ callbackUrl: '/' })}
                        className="w-full flex items-center justify-center gap-3 bg-red-600 text-white py-4 rounded-2xl font-bold text-sm tracking-[0.2em] shadow-lg shadow-red-100 active:scale-[0.98] transition-all"
                    >
                        <FaSignOutAlt /> LOGOUT SYSTEM
                    </button>
                </div>
            </div>

            {/* เพิ่ม Animation ใน globals.css สำหรับ slide-down ด้วยนะครับ */}
            <style jsx>{`
                @keyframes slide-down {
                    from { transform: translateY(-100%); }
                    to { transform: translateY(0); }
                }
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #e36c2f; border-radius: 10px; }
            `}</style>
        </div>
    );
};

export default UserMenu;