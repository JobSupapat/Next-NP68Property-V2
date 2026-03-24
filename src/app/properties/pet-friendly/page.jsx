'use client'
import React, { useState, useEffect } from 'react'
import PropertyCard from '@/components/property/PropertyCard'

export default function PetFriendlyPage() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await fetch('/api/properties');
                const data = await response.json();

                if (Array.isArray(data)) {
                    // ✅ กรองเฉพาะรายการที่ isPetFriendly เป็น true เท่านั้น
                    const filtered = data.filter(item => item.isPetFriendly === true);
                    setProperties(filtered);
                }
            } catch (error) {
                console.error("Fetch error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProperties();
    }, []);

    return (
        <main className="bg-white min-h-screen font-prompt">
            <section className="py-12 md:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* Header ส่วนหัวข้อ PET FRIENDLY */}
                    <div className="border-l-4 border-action pl-4 mb-10">
                        <h1 className="text-3xl font-bold text-[#001b47] uppercase tracking-widest flex items-center gap-3">
                            Pet Friendly Properties 🐾
                        </h1>
                        <p className="text-gray-500 text-sm mt-1 font-light">
                            คัดสรรบ้านและคอนโดที่ต้อนรับสมาชิกสี่ขาของคุณ พบ {properties.length} รายการ
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#001b47]"></div>
                        </div>
                    ) : (
                        <>
                            {properties.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {properties.map((item) => (
                                        <PropertyCard key={item._id} property={item} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-32 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                                    <p className="text-gray-400 text-lg italic">ขณะนี้ยังไม่มีรายการทรัพย์สินที่ระบุว่าเลี้ยงสัตว์ได้</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </main>
    )
}