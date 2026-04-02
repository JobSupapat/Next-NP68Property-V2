'use client'
import React from 'react'
import Image from 'next/image'
import { FaLocationDot, FaFacebook, FaWhatsapp, FaWeibo, FaWeixin } from "react-icons/fa6"; // ใช้ FaWeixin สำหรับ WeChat
import { BiSolidPhoneCall } from "react-icons/bi";
import { MdOutlineEmail } from "react-icons/md";
import { SiLine, SiWhatsapp } from "react-icons/si";

export default function FooterPage() {
    return (
        /* --- 🎨 Theme: Clean & Modern (No Blue) --- */
        <footer className='bg-bg-light border-t border-border-light pt-10 pb-12 lg:flex lg:py-16 font-prompt'>

            {/* 1. ส่วน Logo และคำอธิบาย (คงเดิม 100%) */}
            <div className='mx-4 text-heading flex-1'>
                <Image
                    src="/images/NP68_logo_AllBlack.png"
                    alt="NP68 Logo"
                    width={140}
                    height={55}
                    className='mx-auto mb-4'
                />
                <h4 className='text-justify text-body leading-relaxed'>
                    <span className='text-lg font-bold text-heading'>Nutcharee Property</span> เป็นบริษัทตัวแทนนายหน้าอสังหาริมทรัพย์ที่มีความเชี่ยวชาญในการให้บริการซื้อ ขาย และเช่าอสังหาริมทรัพย์ในประเทศไทย โดยเฉพาะในจังหวัดเชียงใหม่
                </h4>
            </div>

            {/* 2. ส่วนข้อมูลการติดต่อ (คงเดิม 100% ไม่แตะต้อง) */}
            <div className='mt-8 mx-4 text-heading flex-1 lg:mt-0 lg:px-8'>
                <h3 className='text-lg font-bold lg:text-xl text-heading uppercase mb-4'>Nutcharee Property Limited Partnership</h3>

                {/* ที่อยู่ */}
                <div className='flex gap-3 mt-2 items-start text-body'>
                    <span className="mt-1 text-action text-lg"> <FaLocationDot /> </span>
                    <span className='text-justify text-sm leading-relaxed'>
                        309/2 Pa Mai Daeng Village, Village No. 9, Soi 12, Mae Pong Subdistrict, Doi Saket District, Chiang Mai Province 50220
                    </span>
                </div>

                {/* เบอร์โทร */}
                <div className='flex gap-3 items-center mt-4 text-body'>
                    <span className="text-action text-lg"><BiSolidPhoneCall /></span>
                    <span className='text-[16px] font-medium'>0629197915</span>
                </div>

                {/* อีเมล */}
                <div className='flex gap-3 items-center mt-3 text-body'>
                    <span className="text-action text-lg"><MdOutlineEmail /></span>
                    <span className='text-[16px] font-medium'>nutchareeproperty@gmail.com</span>
                </div>
            </div>

            {/* 3. ส่วน Social Media (ปรับใหม่ตามสั่ง: Call, Line, Email, WhatsApp, WeChat) */}
            <div className='mt-8 mx-4 text-heading flex-1 lg:mt-0'>
                <h4 className='text-lg font-bold uppercase tracking-widest mb-6'>Connect With US</h4>
                <div className='flex flex-wrap gap-4 mt-2'>

                    {/* 1. Call - Hover: Dark Charcoal */}
                    <a href="tel:0629197915" className="transition-all hover:-translate-y-1 group">
                        <BiSolidPhoneCall className='w-11 h-11 p-2.5 rounded-full bg-action text-white shadow-lg shadow-orange-100 group-hover:bg-[#1a1a1a] transition-all' title="Call Us" />
                    </a>

                    {/* 2. Line - Hover: Green */}
                    <a href="https://lin.ee/tXdZObI" target="_blank" rel="noopener noreferrer" className="transition-all hover:-translate-y-1 group">
                        <SiLine className='w-11 h-11 p-2.5 rounded-full bg-action text-white shadow-lg shadow-orange-100 group-hover:bg-[#06C755] transition-all' title="Line" />
                    </a>

                    {/* 3. Email - Hover: Burnt Orange (Action) */}
                    <a href="mailto:nutchareeproperty@gmail.com" className="transition-all hover:-translate-y-1 group">
                        <MdOutlineEmail className='w-11 h-11 p-2.5 rounded-full bg-action text-white shadow-lg shadow-orange-100 group-hover:bg-[#e36c2f] transition-all' title="Email" />
                    </a>

                    {/* 4. WhatsApp - Hover: WhatsApp Green */}
                    <a href="https://wa.me/message/NPL2N2PQLC5BJ1" target="_blank" rel="noopener noreferrer" className="transition-all hover:-translate-y-1 group">
                        <FaWhatsapp className='w-11 h-11 p-2.5 rounded-full bg-action text-white shadow-lg shadow-orange-100 group-hover:bg-[#25D366] transition-all' title="WhatsApp" />
                    </a>

                    {/* 5. WeChat - Hover: WeChat Green */}
                    {/* หมายเหตุ: WeChat ปกติเป็น ID แนะนำให้ใส่ Title หรือใช้วิธี Copy ID เมื่อคลิก แต่ในที่นี้เน้น UI ตามสั่ง */}
                    <div className="transition-all hover:-translate-y-1 group cursor-pointer relative">
                        <FaWeixin className='w-11 h-11 p-2.5 rounded-full bg-action text-white shadow-lg shadow-orange-100 group-hover:bg-[#09B83E] transition-all' title="WeChat ID: nutchareeproperty" />
                    </div>

                </div>
            </div>
        </footer>
    )
}