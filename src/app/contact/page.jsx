'use client'
import React from 'react'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa'
import { useRouter } from 'next/navigation'
import LocationSection from '@/components/home/LocationSection'

export default function ContactPage() {
    const router = useRouter();

    return (
        /* พื้นหลังหลักใช้ bg-bg-light (#fdfcfb) */
        <main className="bg-bg-light min-h-screen font-prompt">

            {/* 1. Header Section - ปรับให้ Clean และใช้สี Heading ใหม่ */}
            <section className="py-16 md:py-24 bg-white border-b border-border-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
                    <h1 className="text-3xl md:text-5xl font-bold text-heading uppercase tracking-tight">
                        Contact <span className="text-action">Us</span>
                    </h1>
                    <div className="w-16 h-1 bg-action mt-4 mx-auto md:mx-0"></div>
                </div>
            </section>

            {/* 2. Contact & Form Area */}
            <section className="py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12 md:gap-20">

                        {/* ฝั่งซ้าย: Enquiry Form - ปรับดีไซน์ Input ให้ดูแพงขึ้น */}
                        <div className="flex-1 bg-white p-8 md:p-14 rounded-[40px] shadow-sm border border-border-light">
                            <h2 className="text-2xl font-bold text-heading mb-6">Send us a message</h2>
                            <p className="text-body mb-10 leading-relaxed font-light text-lg">
                                Whether you are looking to buy, rent, or list a property with us, please complete the form below.
                            </p>

                            <form className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="flex flex-col gap-3">
                                        <label className="text-xs font-bold text-heading uppercase tracking-widest">First Name <span className="text-action">*</span></label>
                                        <input type="text" placeholder="Your name" className="p-4 bg-bg-light border border-border-light rounded-2xl outline-none focus:ring-1 focus:ring-action focus:bg-white transition-all" required />
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <label className="text-xs font-bold text-heading uppercase tracking-widest">Last Name <span className="text-action">*</span></label>
                                        <input type="text" placeholder="Your last name" className="p-4 bg-bg-light border border-border-light rounded-2xl outline-none focus:ring-1 focus:ring-action focus:bg-white transition-all" required />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3">
                                    <label className="text-xs font-bold text-heading uppercase tracking-widest">Email Address <span className="text-action">*</span></label>
                                    <input type="email" placeholder="email@example.com" className="p-4 bg-bg-light border border-border-light rounded-2xl outline-none focus:ring-1 focus:ring-action focus:bg-white transition-all" required />
                                </div>
                                <div className="flex flex-col gap-3">
                                    <label className="text-xs font-bold text-heading uppercase tracking-widest">Message <span className="text-action">*</span></label>
                                    <textarea rows="5" placeholder="How can we help you?" className="p-4 bg-bg-light border border-border-light rounded-2xl outline-none focus:ring-1 focus:ring-action focus:bg-white transition-all resize-none" required></textarea>
                                </div>
                                <div className="flex items-start gap-4 p-4 bg-bg-light rounded-xl">
                                    <input type="checkbox" id="consent" className="w-5 h-5 mt-0.5 accent-action cursor-pointer" required />
                                    <label htmlFor="consent" className="text-sm text-body font-light leading-snug cursor-pointer">I consent to having this website store my submitted information so they can respond to my inquiry.</label>
                                </div>
                                <button type="submit" className="w-full bg-action text-white font-bold py-5 rounded-2xl hover:bg-action-hover transition-all uppercase tracking-[0.2em] text-sm shadow-xl shadow-orange-100">
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* ฝั่งขวา: Contact Info (Nutcharee Property) */}
                        <div className="w-full lg:w-[380px]">
                            <div className="bg-white p-10 rounded-[40px] border border-border-light sticky top-32 shadow-sm">
                                <h3 className="text-xl font-bold text-heading mb-10 pb-4 border-b border-border-light">Direct Contact</h3>

                                <div className="space-y-10">
                                    {/* Address */}
                                    <div className="flex gap-5">
                                        <div className="bg-bg-light p-3 rounded-full h-fit">
                                            <FaMapMarkerAlt className="text-action text-xl shrink-0" />
                                        </div>
                                        <div className="text-body font-light leading-relaxed text-sm">
                                            <strong className="text-heading block mb-2 text-base">Nutcharee Property</strong>
                                            309/2 Pa Mai Daeng Village, Village No. 9, Soi 12, Mae Pong Subdistrict, Doi Saket District, Chiang Mai Province 50220
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="flex items-center gap-5">
                                        <div className="bg-bg-light p-3 rounded-full h-fit">
                                            <FaEnvelope className="text-action text-xl shrink-0" />
                                        </div>
                                        <p className="text-body text-sm font-medium hover:text-action transition-colors cursor-pointer break-all">nutchareeproperty@gmail.com</p>
                                    </div>

                                    {/* Phone */}
                                    <div className="flex items-center gap-5">
                                        <div className="bg-bg-light p-3 rounded-full h-fit">
                                            <FaPhoneAlt className="text-action text-xl shrink-0" />
                                        </div>
                                        <p className="text-heading text-lg font-bold">062-919-7915</p>
                                    </div>
                                </div>

                                {/* Social Links - ปรับสีให้เข้ากับธีมส้มอิฐ/เทาเข้ม */}
                                <div className="mt-12 pt-10 border-t border-border-light">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-6">Follow us on social</p>
                                    <div className="flex items-center gap-4">
                                        {[
                                            { icon: <FaInstagram />, href: "#" },
                                            { icon: <FaFacebook />, href: "#" },
                                            { icon: <FaTiktok />, href: "#" }
                                        ].map((social, idx) => (
                                            <a key={idx} href={social.href} className="bg-bg-light text-heading p-4 rounded-2xl hover:bg-action hover:text-white transition-all duration-300 shadow-sm">
                                                {social.icon}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* 3. Discover By Location Section */}
            <div className="border-t border-border-light bg-white">
                <LocationSection />
            </div>
        </main>
    )
}