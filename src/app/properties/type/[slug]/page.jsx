'use client'
import React, { useState, useEffect, use } from 'react'
import PropertyCard from '@/components/property/PropertyCard'

export default function PropertyTypePage({ params }) {
    const unwrappedParams = use(params);
    const typeQuery = unwrappedParams.slug; // รับค่า 'land', 'house', หรือ 'condo'

    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await fetch('/api/properties');
                const data = await response.json();

                if (Array.isArray(data)) {
                    // กรองข้อมูล: ดึงเฉพาะรายการที่ type ตรงกับ URL (เช่น 'Land')
                    const filtered = data.filter(item =>
                        item.type.toLowerCase() === typeQuery.toLowerCase()
                    );
                    setProperties(filtered);
                }
            } catch (error) {
                console.error("Failed to fetch:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProperties();
    }, [typeQuery]);

    // ปรับหัวข้อ (เช่น land -> LAND PROPERTIES)
    const displayTitle = typeQuery.toUpperCase();

    return (
        <main className="bg-white min-h-screen font-prompt">
            <section className="py-12 md:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* Header ส่วนหัวข้อหมวดหมู่ */}
                    <div className="border-l-4 border-[#e0bf8d] pl-4 mb-10">
                        <h1 className="text-3xl font-bold text-[#001b47] uppercase tracking-widest">
                            {displayTitle} PROPERTIES
                        </h1>
                        <p className="text-gray-500 text-sm mt-1 font-light">
                            พบรายการที่ดินและอสังหาฯ ทั้งหมด {properties.length} รายการในหมวดหมู่นี้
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
                                <div className="text-center py-24 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                                    <p className="text-gray-400 text-lg italic font-light">ขออภัยครับ ยังไม่มีรายการที่ดินในขณะนี้</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </main>
    )
}