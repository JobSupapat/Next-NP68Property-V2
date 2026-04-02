'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function LocationCard({ zone }) {
    return (
        <Link
            href={`/search-result?zone=${encodeURIComponent(zone.name)}`}
            /* ค่อยๆ ปรับความโค้งมนเป็น rounded-[32px] ตามสไตล์ใหม่ และ shadow จางๆ */
            className="relative group block overflow-hidden rounded-[32px] shadow-sm aspect-[4/5] md:aspect-[4/3] bg-bg-light border border-border-light transition-all duration-500 hover:shadow-xl hover:shadow-orange-50/50"
        >
            {/* Background Image: รูปแรกของโครงการล่าสุดในโซน */}
            <Image
                src={zone.image || "/images/placeholder-property.jpg"}
                alt={zone.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                priority
            />

            {/* Overlay Gradient: ปรับให้ดู Smooth และพรีเมียมขึ้นเพื่อให้ตัวหนังสือสีขาวอ่านง่าย */}
            <div className="absolute inset-0 bg-gradient-to-t from-heading/90 via-heading/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

            {/* ✅ ส่วนบน: ชื่อ Zone (ลบ Chiang Mai Badge ออกแล้ว) */}
            <div className="absolute top-4 left-4 right-8">
                {/* เหลือแค่ชื่อโซน ขนาดใหญ่และชัดเจน */}
                <h3 className="text-white text-lg md:text-xl font-bold drop-shadow-md tracking-tight uppercase">
                    {zone.name} Zone
                </h3>
            </div>

            {/* ส่วนล่าง: Explore More - เปลี่ยนเป็นสีส้ม Action เมื่อ Hover */}
            <div className="absolute bottom-4 left-4 right-8 flex justify-between items-center border-t border-white/20 pt-5">
                <span className="text-white text-[11px] md:text-[13px] font-bold uppercase tracking-[0.2em] group-hover:text-action transition-colors duration-300">
                    Explore More
                </span>

                {/* Icon วงกลม: เปลี่ยนเป็นสีส้ม Action เมื่อ Hover */}
                <div className="w-9 h-9 border border-white/50 rounded-full flex items-center justify-center group-hover:bg-action group-hover:border-action transition-all duration-500">
                    <div className="w-0 h-0 border-t-[4.5px] border-t-transparent border-l-[7.5px] border-l-white border-b-[4.5px] border-b-transparent ml-1.5"></div>
                </div>
            </div>
        </Link>
    )
}