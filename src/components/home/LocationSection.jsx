'use client'
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import LocationCard from './LocationCard'

export default function LocationSection() {
    const [zones, setZones] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLocationData = async () => {
            try {
                const res = await fetch('/api/properties');
                // แก้ไขจาก response.json() เป็น res.json() เพื่อแก้ ReferenceError
                const data = await res.json();

                if (Array.isArray(data)) {
                    // 1. เรียงข้อมูลล่าสุดขึ้นก่อน
                    const sorted = [...data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

                    // 2. Map โซน (ใช้ Uppercase เป็น Key เพื่อจัดกลุ่มให้แม่นยำ)
                    const zonesMap = new Map();
                    sorted.forEach(item => {
                        const rawZone = item.zone ? item.zone.trim() : "Unknown";
                        const zoneKey = rawZone.toUpperCase(); // ✅ ใช้ตัวพิมพ์ใหญ่ในการรวมกลุ่ม

                        if (!zonesMap.has(zoneKey)) {
                            zonesMap.set(zoneKey, {
                                name: rawZone, // เก็บค่าดั้งเดิมไว้แสดงผล หรือใช้ Uppercase ตามต้องการ
                                image: item.images?.[0] || null,
                                count: 1
                            });
                        } else {
                            const existing = zonesMap.get(zoneKey);
                            zonesMap.set(zoneKey, { ...existing, count: existing.count + 1 });
                        }
                    });

                    setZones(Array.from(zonesMap.values()));
                }
            } catch (error) {
                console.error("Fetch Error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchLocationData();
    }, []);

    if (loading || zones.length === 0) return null;

    return (
        /* ใช้พื้นหลังสีขาวนวล bg-bg-light ตาม Branding */
        <section className="py-20 sm:py-32 bg-bg-light font-prompt border-t border-border-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section: ใช้ whileInView แกน Y ตามสเปค */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-5xl font-bold text-heading tracking-tight">
                        Discover Properties <span className="text-action">By Location</span>
                    </h2>
                    <div className="w-20 h-1.5 bg-action mx-auto mt-6 rounded-full"></div>
                    <p className="text-body mt-6 text-sm sm:text-lg font-light max-w-2xl mx-auto leading-relaxed">
                        จากบ้านหรู คอนโดใจกลางเมือง ไปจนถึงที่ดินทำเลทอง — ค้นหาพิกัดที่ตอบโจทย์ไลฟ์สไตล์ของคุณในย่านที่ดีที่สุดของเชียงใหม่
                    </p>
                </motion.div>

                {/* Grid System: ใส่ Staggered Animation ให้กับการ์ดแต่ละใบ */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-10">
                    {zones.map((zone, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.1, // ค่อยๆ เด้งขึ้นมาทีละใบ
                                ease: "easeOut"
                            }}
                        >
                            <LocationCard zone={zone} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}