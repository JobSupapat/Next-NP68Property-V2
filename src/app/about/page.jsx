'use client'
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { SiLine } from 'react-icons/si' // นำเข้า icon line เพิ่มความสวยงาม

export default function AboutPage() {
    const router = useRouter();

    // --- ส่วน Variants (ปรับให้นุ่มนวลขึ้น) ---
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const photoVariants = {
        hidden: { x: -60, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 40,
                damping: 20,
                delay: 0.2
            }
        }
    };

    const textVariants = {
        hidden: { x: 60, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 40,
                damping: 20,
                delay: 0.4
            }
        }
    };

    return (
        /* พื้นหลังใช้ bg-bg-light (#fdfcfb) เพื่อความ Luxury */
        <main className="bg-bg-light min-h-screen font-prompt overflow-hidden">

            {/* 1. ส่วนหัวข้อเพจ (Minimal Style) */}
            <section className="pt-16 pb-8 mx-auto">
                <div className="max-w-7xl px-4 sm:px-6 lg:px-8 text-start mx-auto">
                    <h1 className="text-3xl md:text-5xl font-bold mb-6 text-heading tracking-tight">
                        About <span className="text-action">Us</span>
                    </h1>
                    <div className='border-b border-border-light w-full' />
                </div>
            </section>

            {/* 2. ส่วน Animation ไหลมาเจอกัน */}
            <motion.section
                className="py-12 md:py-24"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

                        {/* 📸 รูปภาพทางซ้าย (1:1 Square) */}
                        <motion.div
                            className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl shadow-gray-200 border-[12px] border-white"
                            variants={photoVariants}
                        >
                            <Image
                                src="/images/NP68_Logo.jpg"
                                alt="Nathita Ren - Real Estate Agent"
                                fill
                                className="object-cover"
                                priority
                            />
                            {/* Overlay จางๆ ให้ดูแพง */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </motion.div>

                        {/* ✍️ รายละเอียดทางขวา */}
                        <motion.div
                            className="space-y-8"
                            variants={textVariants}
                        >
                            <div className="border-l-4 border-action pl-8 mb-10">
                                <h2 className="text-4xl md:text-5xl font-bold text-heading leading-tight font-prompt">
                                    Nathita Ren <br />
                                    <span className="text-action text-2xl md:text-3xl font-medium">Professional Real Estate Agent</span>
                                </h2>
                            </div>

                            <p className="text-xl font-light leading-[2] text-body whitespace-pre-line">
                                Dedicated and experienced Real Estate Agent with over 10 years of expertise in the luxury property market.
                                <br /><br />
                                Known for exceptional customer service, in-depth market knowledge, and a proven track record of successful transactions. Committed to helping clients find their dream homes and investment properties.
                            </p>

                            {/* ปุ่มติดต่อ (LINE Green - ปรับให้โมเดิร์น) */}
                            <div className="pt-10 border-t border-border-light mt-12">
                                <button
                                    onClick={() => router.push('/contact')}
                                    className="bg-[#06C755] text-white px-10 py-5 rounded-2xl font-bold hover:bg-[#05b34c] hover:scale-105 transition-all duration-300 shadow-xl shadow-green-100 flex items-center gap-3 uppercase text-sm tracking-widest"
                                >
                                    <SiLine className="text-2xl" />
                                    Add Line Me.
                                </button>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </motion.section>

        </main>
    )
}