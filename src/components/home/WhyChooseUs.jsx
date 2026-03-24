'use client'
import React from 'react'
import { FaCheckCircle } from 'react-icons/fa'

const WhyChooseUs = () => {
    return (
        <div className="w-full flex flex-col gap-10">

            {/* 1. Header ส่วน Why Choose */}
            <div className="space-y-2">
                <h2 className="text-lg lg:text-2xl font-bold text-white uppercase relative inline-block pb-3">
                    Why Choose NP68 Property ?
                </h2>

                <p className="text-white/80 text-sm leading-relaxed font-light max-w-lg">
                    At NP68 Property, we are committed to delivering exceptional real estate services in Chiang Mai. Whether you are looking to buy, sell, or rent, our professional team ensures a smooth and efficient process tailored to your needs.
                </p>
            </div>

            {/* 2. Feature List */}
            <div className="grid grid-cols-1 gap-6">
                {[
                    { title: 'Expertise', desc: 'With extensive experience in the Chiang Mai real estate market, we provide expert guidance and strategic insights to help you make informed decisions.' },
                    { title: 'Integrity', desc: 'Transparency, honesty, and ethical business practices are at the core of everything we do, ensuring secure and reliable transactions.' },
                    { title: 'Client Focus', desc: 'We prioritize your satisfaction by offering personalized solutions that align with your unique requirements, whether you are a homebuyer, investor, or tenant.' },
                    { title: 'Network', desc: 'Our strong connections with developers, investors, and industry professionals provide exclusive access to the best real estate opportunities.' }
                ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                        <FaCheckCircle className="text-action text-lg mt-1 shrink-0" />
                        <div className="space-y-1">
                            <h4 className="font-bold text-[16px] lg:text-[20px] text-white uppercase tracking-wide">
                                {item.title}
                            </h4>
                            <p className="text-[14px] lg:text-[16px] text-white/70 leading-snug">
                                {item.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default WhyChooseUs