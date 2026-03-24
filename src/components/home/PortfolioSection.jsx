'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function PortfolioSection() {
    const [portfolio, setPortfolio] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPortfolio = async () => {
            try {
                const res = await fetch('/api/portfolio');
                if (!res.ok) throw new Error('Failed to fetch');
                const data = await res.json();
                if (data) setPortfolio(data);
            } catch (err) {
                console.error("Fetch Portfolio Error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPortfolio();
    }, []);

    if (loading || !portfolio) return null;

    return (
        /* ใช้พื้นหลังสี bg-bg-light (#fdfcfb) และ font-prompt */
        <section className="py-20 sm:py-32 bg-bg-light font-prompt overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* 📌 1. Header & Description: Animation แกน Y ตามสเปค */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-3xl mb-16 sm:mb-24"
                >
                    <h2 className="text-3xl sm:text-5xl font-bold text-heading capitalize tracking-tighter mb-6">
                        Our <span className="text-action">Portfolio</span>
                    </h2>
                    <div className="w-16 h-1 bg-action mb-8 rounded-full"></div>
                    <p className="text-body text-sm sm:text-lg leading-relaxed whitespace-pre-line font-light">
                        {portfolio.description}
                    </p>
                </motion.div>

                {/* 📌 2. Image Grid: ใช้ rounded-[32px] นิ่งสนิท ไม่เล่น Effect ตอน Hover */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
                    {portfolio.images.map((imgUrl, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.05,
                                ease: "easeOut"
                            }}
                            /* เน้นความนิ่ง เรียบหรู ด้วย rounded-[32px] และ Border บางๆ */
                            className="relative aspect-square overflow-hidden rounded-[32px] shadow-sm border border-border-light bg-white"
                        >
                            <Image
                                src={imgUrl}
                                alt={`Portfolio ${index + 1}`}
                                fill
                                className="object-cover" // ถอด transition และ scale ออกเพื่อให้ภาพนิ่ง
                            />

                            {/* Overlay จางๆ ทับหน้าภาพเล็กน้อยเพื่อให้สีคุมโทนเดียวกันทั้ง Grid */}
                            <div className="absolute inset-0 bg-heading/5 opacity-40"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}