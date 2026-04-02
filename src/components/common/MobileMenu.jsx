"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // ✅ นำเข้าเพื่อเช็ค Path ปัจจุบัน
import { IoMdClose } from 'react-icons/io';
import { navLinks } from './navData';

const MobileMenu = ({ isOpen, onClose }) => {
    const pathname = usePathname(); // ✅ สร้างค่า pathname เพื่อเปรียบเทียบ

    if (!isOpen) return null;

    // ✅ ฟังก์ชันจัดการการกดปุ่มในเมนูมือถือ (เพื่อรองรับ Smooth Scroll บนหน้าหลัก)
    const handleLinkClick = (e, href) => {
        if (pathname === '/' && href === '/') {
            e.preventDefault();
            onClose(); // ปิดเมนู
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            onClose(); // ปิดเมนูปกติสำหรับ Link อื่นๆ
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex">
            <div
                className="fixed inset-0 bg-black/50 transition-opacity"
                onClick={onClose}
            ></div>

            <div className="relative w-4/5 max-w-[300px] bg-white h-full shadow-xl animate-slide-in flex flex-col font-prompt">
                <div className="flex items-center justify-between p-4 border-b border-border-light">
                    <span className="text-heading font-bold text-sm uppercase tracking-widest">Main Menu</span>
                    <button onClick={onClose} className="text-body text-2xl">
                        <IoMdClose />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <ul className="flex flex-col">
                        {navLinks.map((link) => (
                            <li key={link.name} className="border-b border-border-light">
                                <Link
                                    href={link.href}
                                    onClick={(e) => handleLinkClick(e, link.href)}
                                    className="block px-6 py-4 text-heading nav-menu-item text-sm active:bg-gray-100 transition-colors font-bold uppercase"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="p-4 bg-bg-light border-t border-border-light">
                    <p className="text-[10px] text-gray-400 text-center uppercase font-medium tracking-tighter">
                        NP68 Property | 2026 Management
                    </p>
                </div>

                {/* 📌 Language Selection Hidden for Client Review */}
                {/* <div className="p-6 border-t border-border-light"> ... </div> */}
            </div>
        </div>
    );
};

export default MobileMenu;