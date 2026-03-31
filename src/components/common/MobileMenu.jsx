"use client";
import Link from 'next/link';
import { IoMdClose } from 'react-icons/io';
import { navLinks } from './navData';
import { FaSignOutAlt, FaPlusCircle, FaUserCircle } from 'react-icons/fa';
import { signOut } from "next-auth/react";

const MobileMenu = ({ isOpen, onClose, session }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex">
            <div
                className="fixed inset-0 bg-black/50 transition-opacity"
                onClick={onClose}
            ></div>

            <div className="relative w-4/5 max-w-[300px] bg-white h-full shadow-xl animate-slide-in flex flex-col">
                <div className="flex items-center justify-between p-4 border-b border-border-light">
                    <span className="text-body font-bold text-sm">Menu</span>
                    <button onClick={onClose} className="text-body text-2xl">
                        <IoMdClose />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <ul className="flex flex-col">
                        {session && (
                            <div className="bg-gray-50 border-b border-border-light pb-2">
                                <p className="px-6 py-3 text-[10px] font-bold text-action uppercase tracking-widest">Admin Management</p>
                                <li><Link href="/admin/add-property" onClick={onClose} className="flex items-center gap-3 px-8 py-3 text-heading text-sm font-medium border-b border-white"><FaPlusCircle className="text-xs" /> Add Property</Link></li>
                                <li><Link href="/admin/add-portfolio" onClick={onClose} className="flex items-center gap-3 px-8 py-3 text-heading text-sm font-medium border-b border-white"><FaPlusCircle className="text-xs" /> Add Portfolio</Link></li>
                                <li><Link href="/admin/add-blog" onClick={onClose} className="flex items-center gap-3 px-8 py-3 text-heading text-sm font-medium"><FaPlusCircle className="text-xs" /> Add Blog</Link></li>
                            </div>
                        )}

                        {navLinks.map((link) => (
                            <li key={link.name} className="border-b border-border-light">
                                <Link
                                    href={link.href}
                                    onClick={onClose}
                                    className="block px-6 py-4 text-heading nav-menu-item text-sm active:bg-gray-100 transition-colors"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {session && (
                        <div className="p-4 border-t border-border-light mt-auto">
                            <button
                                onClick={() => signOut({ callbackUrl: '/' })}
                                className="w-full flex items-center justify-center gap-2 bg-red-600 text-white py-4 rounded-xl font-bold text-xs tracking-widest active:scale-95 transition-all shadow-lg shadow-red-100"
                            >
                                <FaSignOutAlt /> LOGOUT
                            </button>
                        </div>
                    )}
                </div>

                {/* 📌 Language Selection Hidden for Client Review */}
                {/* <div className="p-6 border-t border-border-light">
                    <div className="flex items-center space-x-2 text-primary font-bold text-sm cursor-pointer">
                        <img src="https://flagcdn.com/w20/gb.png" alt="English" className="w-5" />
                        <span className="uppercase tracking-wider">English</span>
                        <span className="text-[10px]">▼</span>
                    </div>
                </div> 
                */}
            </div>
        </div>
    );
};

export default MobileMenu;   