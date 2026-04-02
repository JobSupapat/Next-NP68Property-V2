'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion' // นำเข้า motion สำหรับลูกเล่นเลื่อนขึ้น
import HeroSlider from '@/components/home/HeroSlider'
import SearchBar from '@/components/home/SearchBar'
import PropertyCard from '@/components/property/PropertyCard'
import EnquirySection from '@/components/home/EnquirySection'
import LocationSection from '@/components/home/LocationSection'
import PortfolioSection from '@/components/home/PortfolioSection'

export default function Homepage() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch('/api/properties')

        // ✅ [Fix] ตรวจสอบ Response ก่อนเรียก .json() เพื่อป้องกัน SyntaxError
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json()

        if (Array.isArray(data)) {
          // กรองเอาเฉพาะทรัพย์ที่ตั้งค่าเป็น Featured มาแสดงที่หน้าแรก (ถ้ามี)
          // หรือแสดง 6 รายการล่าสุด
          setProperties(data.slice(0, 6))
        }
      } catch (error) {
        console.error("Failed to fetch properties:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProperties()
  }, [])

  // Variants สำหรับการเลื่อนขึ้นแกน Y ที่เราตกลงกันไว้ (Subtle & Elegant)
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  }

  return (
    /* พื้นหลังหลักใช้สีขาวนวล bg-bg-light เพื่อความ Luxury */
    <main className="bg-bg-light overflow-hidden">

      {/* 1 & 2: Hero & Search (แสดงทันที ไม่ต้องรอเลื่อน) */}
      <HeroSlider />
      <SearchBar />

      {/* 3. ส่วน Featured Properties */}
      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Header ส่วนหัวข้อ: ใช้ whileInView แกน Y */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-heading tracking-tight">
              Featured <span className="text-action">Properties</span>
            </h2>
            <div className="w-20 h-1.5 bg-action mx-auto mt-6 rounded-full"></div>
            <p className="text-body mt-6 text-lg font-light max-w-2xl mx-auto leading-relaxed">
              Discover top listings handpicked just for you. Find your perfect home in the best locations across Chiang Mai.
            </p>
          </motion.div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-action"></div>
              <p className="mt-4 text-gray-400 text-sm">กำลังค้นหาทรัพย์สินแนะนำ...</p>
            </div>
          ) : (
            /* Grid แสดงรายการทรัพย์: ใช้ staggered animation เล็กน้อยเพื่อให้ค่อยๆ ขึ้นทีละใบ */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {properties.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <PropertyCard property={item} />
                </motion.div>
              ))}
            </div>
          )}

          {/* Load More Button: เปลี่ยนจากน้ำเงินทอง เป็นส้มอิฐ/ขาวนวล */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-20"
          >
            <button
              onClick={() => window.location.href = '/properties'}
              className="bg-white border-2 border-action text-action hover:bg-action hover:text-white font-bold py-4 px-14 transition-all duration-500 uppercase tracking-[0.2em] text-xs rounded-2xl shadow-lg shadow-orange-50 hover:shadow-orange-200"
            >
              Explore All Properties
            </button>
          </motion.div>
        </div>
      </section>

      {/* 4. ส่วน Location Section (ใส่ Animation ข้างในไฟล์ Component อยู่แล้ว) */}
      <LocationSection />

      {/* 5. ส่วน Enquiry Section (ปรับปรุงให้รองรับ whileInView) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <EnquirySection />
      </motion.div>

      {/* 6. ส่วน Portfolio Section (ปิดงานด้วยความพรีเมียม) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <PortfolioSection />
      </motion.div>

    </main>
  )
}