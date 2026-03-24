"use client";
import Link from 'next/link';
import { IoMdClose } from 'react-icons/io';
import { navLinks } from './navData';

const MobileMenu = ({ isOpen, onClose }) => {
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