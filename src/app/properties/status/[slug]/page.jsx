'use client'
import React, { useState, useEffect, use } from 'react'
import PropertyCard from '@/components/property/PropertyCard'

export default function PropertyStatusPage({ params }) {
    const unwrappedParams = use(params);
    const statusQuery = unwrappedParams.slug; // รับค่า 'sale' หรือ 'rent'

    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await fetch('/api/properties');
                const data = await response.json();

                if (Array.isArray(data)) {
                    // กรองข้อมูล: ถ้า URL เป็น 'sale' ให้ดึงเฉพาะ status 'Sale'
                    const filtered = data.filter(item =>
                        item.status.toLowerCase() === statusQuery.toLowerCase()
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
    }, [statusQuery]);

    // จัดตัวอักษรหัวข้อ (เช่น sale -> FOR SALE)
    const displayTitle = statusQuery === 'sale' ? 'FOR SALE' : 'FOR RENT';

    return (
        /* เปลี่ยน bg-white เป็น bg-[#fdfcfb] (ขาวนวล/ครีม) เพื่อความละมุนตามแบบ Reference */
        <main className="bg-bg-light min-h-screen font-prompt">
            <section className="py-12 md:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* Header ส่วนหัวข้อหมวดหมู่: เปลี่ยน Border จากทองเป็นส้มอิฐ และ Text จากน้ำเงินเป็นเทาเข้ม */}
                    <div className="border-l-4 border-action pl-6 mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold text-heading uppercase tracking-tight">
                            Properties <span className="text-action">{displayTitle}</span>
                        </h1>
                        <p className="text-gray-500 text-sm mt-2 font-medium">
                            พบทรัพย์สินทั้งหมด <span className="text-heading font-bold">{properties.length}</span> รายการในหมวดหมู่นี้
                        </p>
                    </div>

                    {/* ส่วนแสดงผลข้อมูล */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-32">
                            {/* เปลี่ยนสี Spinner จากน้ำเงินเป็นส้มอิฐ */}
                            <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-action"></div>
                            <p className="mt-4 text-gray-400 animate-pulse">กำลังโหลดข้อมูล...</p>
                        </div>
                    ) : (
                        <>
                            {properties.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                                    {properties.map((item) => (
                                        <PropertyCard key={item._id} property={item} />
                                    ))}
                                </div>
                            ) : (
                                /* หน้า Empty State: ปรับสีให้ดู Clean */
                                <div className="text-center py-32 bg-white rounded-3xl border border-border-light shadow-sm">
                                    <div className="text-gray-300 text-6xl mb-4 flex justify-center">🏙️</div>
                                    <p className="text-heading text-xl font-bold">ไม่พบรายการประกาศ</p>
                                    <p className="text-gray-400 mt-1 italic font-light">ขออภัยครับ ยังไม่มีรายการประกาศในหมวดหมู่นี้ในขณะนี้</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </main>
    )
}