'use client'
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaSearch, FaCalendarAlt, FaMoneyBillWave, FaFileContract, FaHome, FaLine } from 'react-icons/fa'

export default function HowToRentPage() {

    // ข้อมูลขั้นตอนการเช่า (Icon Colors: Burnt Orange)
    const steps = [
        {
            id: 1,
            icon: <FaSearch className="text-action" />,
            title: "1. Find A House You’re Interested In",
            description: "Start by browsing through our website or social media posts. Once you find a house you like, take a screenshot or send us the link via LINE.",
            details: ["We'll check the availability and move-in readiness for you."]
        },
        {
            id: 2,
            icon: <FaCalendarAlt className="text-action" />,
            title: "2. Schedule A Viewing",
            description: "If the house is still available, we'll arrange a convenient time for you to visit.",
            details: ["During the visit, you'll receive all details including rental terms, space information, and nearby amenities."]
        },
        {
            id: 3,
            icon: <FaMoneyBillWave className="text-action" />,
            title: "3. Reserve The House",
            description: "If you decide to rent, pay a reservation deposit (usually equal to 1 month's rent).",
            details: ["Our team will secure the house for you and take down all public listings."]
        },
        {
            id: 4,
            icon: <FaFileContract className="text-action" />,
            title: "4. Sign The Rental Agreement",
            description: "We'll prepare the official rental agreement and you'll make the advance rental payment as stated in the contract.",
            details: ["Our team will walk you through everything clearly and professionally."]
        },
        {
            id: 5,
            icon: <FaHome className="text-action" />,
            title: "5. Move In",
            description: "Once everything is finalized, you're ready to move in!",
            details: ["Get assistance with utilities, keys, and any move-in tips. Enjoy your new home with peace of mind."]
        }
    ];

    return (
        <main className="bg-bg-light min-h-screen font-prompt">
            {/* 1. Banner Header */}
            <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <Image
                    src="/images/C-Living-7.jpg"
                    alt="How to rent banner"
                    fill
                    className="object-cover brightness-[0.4]"
                    priority
                />
                <div className="relative z-10 text-center px-4 max-w-4xl">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-6xl font-bold text-white uppercase tracking-tight mb-6"
                    >
                        How To Rent With <span className="text-action">NP68</span>
                    </motion.h1>
                    <p className="text-gray-200 font-light text-lg md:text-xl leading-relaxed">
                        Renting a house with us is simple and hassle-free, <br className="hidden md:block" />
                        with professional support every step of the way.
                    </p>
                </div>
            </section>

            {/* 2. Steps Section */}
            <section className="py-20 md:py-32 bg-bg-light">
                <div className="mx-auto max-w-5xl px-4 sm:px-6">

                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-4xl font-bold text-heading mb-6 tracking-tight">
                            Simple Steps to Your New Home
                        </h2>
                        <div className="w-20 h-1.5 bg-action mx-auto rounded-full mb-6"></div>
                        <p className="text-body text-lg font-light max-w-2xl mx-auto leading-relaxed">
                            Just follow a few simple steps, and our professional team will guide you every step of the way.
                        </p>
                    </div>

                    <div className="space-y-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.id}
                                // ✅ ปรับเป็นเลื่อนขึ้นแกน Y อย่างเดียว (Subtle & Elegant)
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{
                                    duration: 0.8,
                                    delay: index * 0.15,
                                    ease: "easeOut"
                                }}
                                className="bg-white p-8 md:p-12 rounded-[40px] shadow-sm border border-border-light flex flex-col md:flex-row gap-8 items-center md:items-start group hover:shadow-xl transition-all duration-500"
                            >
                                <div className="text-5xl bg-bg-light p-6 rounded-[2rem] group-hover:bg-action group-hover:text-white transition-colors duration-500">
                                    {step.icon}
                                </div>
                                <div className="flex-1 text-center md:text-left">
                                    <h3 className="text-2xl font-bold text-heading mb-4 group-hover:text-action transition-colors">
                                        {step.title}
                                    </h3>
                                    <p className="text-body mb-6 font-light leading-relaxed text-lg">
                                        {step.description}
                                    </p>
                                    <ul className="inline-block md:block list-none space-y-3">
                                        {step.details.map((detail, i) => (
                                            <li key={i} className="flex items-center gap-3 text-gray-500 font-light text-sm">
                                                <span className="w-1.5 h-1.5 bg-action rounded-full"></span>
                                                {detail}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* 3. Call to Action */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="mt-32 text-center bg-white border border-border-light p-12 md:p-20 rounded-[50px] shadow-2xl shadow-gray-100 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-action/5 rounded-full -mr-16 -mt-16"></div>

                        <h2 className="text-3xl md:text-5xl font-bold text-heading mb-8 tracking-tight">Ready To Get Started?</h2>
                        <p className="text-body mb-12 font-light text-lg max-w-xl mx-auto">
                            Have questions or want to begin the process? Contact us anytime via LINE for immediate assistance.
                        </p>

                        <a
                            href="https://lin.ee/kBrSJiW"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-4 bg-[#06C755] text-white px-12 py-6 rounded-2xl font-bold text-xl hover:bg-[#05b34c] transition-all shadow-xl shadow-green-100 hover:scale-105 active:scale-95 tracking-wide"
                        >
                            <FaLine className="text-3xl" />
                            ADD LINE FOR ASSISTANCE
                        </a>
                    </motion.div>

                </div>
            </section>
        </main>
    )
}