'use client'
import React from 'react'
// Import 2 คอมโพเนนต์ย่อยที่เราแยกไว้
import WhyChooseUs from './WhyChooseUs'
import EnquiryFormOnly from './EnquiryFormOnly'

const EnquirySection = () => {
    return (
        // กำหนดพื้นหลังสีน้ำเงินเข้ม (Primary) ทั่วทั้ง Section
        <section className="bg-primary py-12 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Master Layout Control:
                   - ในมือถือ: เป็น flex-col (Inquiry Form อยู่บน, Why Choose Us อยู่ล่างตามลำดับการเขียน)
                   - ใน Desktop (min-[1201px]): เป็น flex-row เพื่อให้ Why Choose Us (ซ้าย) คู่กับ Enquiry Form (ขวา)
                */}
                <div className="flex flex-col min-[1201px]:flex-row gap-12 lg:gap-20 items-start ">

                    {/* ฝั่งซ้าย (Desktop): Inquiry Form (สีขาว/rounded-xl/border) */}
                    <div className="w-full min-[1201px]:w-1/2">
                        <EnquiryFormOnly />
                    </div>

                    {/* ฝั่งขวา (Desktop): Why Choose Us */}

                    <div className="w-full min-[1201px]:w-1/2 lg:mt-16">
                        <WhyChooseUs />
                    </div>

                </div>
            </div>
        </section>
    )
}

export default EnquirySection