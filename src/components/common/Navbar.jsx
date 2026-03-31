"use client";
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBars, FaUserCircle, FaSignOutAlt, FaPlusCircle, FaCaretDown } from 'react-icons/fa';
import { useSession, signOut } from "next-auth/react";
import { navLinks } from './navData'; // อยู่โฟลเดอร์เดียวกัน
import MobileMenu from './MobileMenu'; // อยู่โฟลเดอร์เดียวกัน

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [lang, setLang] = useState('en');
    const pathname = usePathname();
    const { data: session } = useSession();

    return (
        <nav className="sticky top-0 z-50 w-full shadow-sm bg-white border-b border-border-light font-prompt">
            <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">

                {/* --- Mobile View --- */}
                <div className="flex h-15 items-center justify-between min-[1201px]:hidden">
                    <button onClick={() => setIsOpen(true)} className="text-heading text-2xl">
                        <FaBars />
                    </button>
                    <Link href="/" className="h-full py-1 flex items-center">
                        <Image src="/images/NP68_logo_AllBlack.png" alt="Logo" width={110} height={40} className="h-full w-auto object-contain" priority />
                    </Link>
                    <div className="text-heading text-2xl">
                        {session ? <Link href="/admin/add-property"><FaPlusCircle className="text-action" /></Link> : <Link href="/login"><FaUserCircle /></Link>}
                    </div>
                </div>

                {/* --- Desktop View --- */}
                <div className="hidden min-[1201px]:flex h-25 items-center justify-between gap-4">
                    <Link href="/" className="flex-shrink-0 h-full py-2 flex items-center">
                        <Image src="/images/NP68_logo_AllBlack.png" alt="Logo" width={180} height={70} className="h-full w-auto object-contain" priority />
                    </Link>

                    <ul className="flex items-center space-x-5 xl:space-x-7">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className={`text-[13px] font-bold tracking-tight whitespace-nowrap relative group transition-colors duration-300 
                                            ${isActive ? 'text-action' : 'text-heading hover:text-action'}`}
                                    >
                                        {link.name}
                                        <span className={`absolute left-0 bottom-[-4px] w-full h-[1.5px] bg-action transition-transform duration-300 ease-in-out origin-left
                                            ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                                        ></span>
                                    </Link>
                                </li>
                            );
                        })}

                        {session && (
                            <li className="relative group py-2">
                                <button className="flex items-center gap-1 text-[13px] text-heading font-bold hover:text-action transition-colors uppercase whitespace-nowrap">
                                    Manage <FaCaretDown className="text-[10px] group-hover:rotate-180 transition-transform duration-300" />
                                </button>
                                <div className="absolute left-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[60]">
                                    <Link href="/admin/add-property" className="flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold text-gray-700 hover:bg-gray-50 hover:text-action transition-colors border-b border-gray-50 whitespace-nowrap">
                                        <FaPlusCircle /> ADD PROPERTY
                                    </Link>
                                    <Link href="/admin/add-portfolio" className="flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold text-gray-700 hover:bg-gray-50 hover:text-action transition-colors whitespace-nowrap border-b border-gray-50">
                                        <FaPlusCircle /> ADD PORTFOLIO
                                    </Link>
                                    <Link href="/admin/add-blog" className="flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold text-gray-700 hover:bg-gray-50 hover:text-action transition-colors whitespace-nowrap">
                                        <FaPlusCircle /> ADD BLOG
                                    </Link>
                                </div>
                            </li>
                        )}
                    </ul>

                    <div className="flex items-center space-x-5 text-heading flex-shrink-0">
                        {/* 📌 Language Toggle Hidden for Client Review */}
                        {/* <div className="relative group py-2 cursor-pointer"> ... </div> */}

                        {session ? (
                            <div className="flex items-center space-x-3 border-l border-gray-200 pl-5">
                                <div className="hidden lg:flex flex-col items-end">
                                    <span className="text-[9px] text-gray-400 uppercase font-bold leading-none mb-0.5">Admin</span>
                                    <span className="text-[11px] font-bold text-action leading-none">{session.user.name}</span>
                                </div>
                                <button
                                    onClick={() => signOut({ callbackUrl: '/' })}
                                    className="bg-gray-100 text-gray-600 hover:bg-status-red hover:text-white p-2 rounded-full transition-all duration-300 group"
                                    title="Logout"
                                >
                                    <FaSignOutAlt className="text-sm" />
                                </button>
                            </div>
                        ) : (
                            <Link href="/login" className="flex items-center space-x-1.5 hover:text-action transition-colors duration-300">
                                <FaUserCircle className="text-xl" />
                                <span className="text-[12px] font-bold uppercase">Login</span>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
            <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} session={session} />
        </nav>
    );
};

export default Navbar;