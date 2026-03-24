'use client'
import React, { useState, useEffect } from 'react'
import PropertyCard from '@/components/property/PropertyCard'

export default function LandPage() {
    const [lands, setLands] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLands = async () => {
            try {
                const response = await fetch('/api/properties');
                const data = await response.json();

                if (Array.isArray(data)) {
                    // กรองเฉพาะรายการที่เป็น 'Land' หรือ 'ที่ดินเปล่า'
                    const filtered = data.filter(item =>
                        item.type === 'Land' || item.type === 'ที่ดินเปล่า'
                    );
                    setLands(filtered);
                }
            } catch (error) {
                console.error("Fetch error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchLands();
    }, []);

    return (
        /* เปลี่ยน bg-white เป็น bg-bg-light (#fdfcfb) เพื่อความหรูหราแบบ Soft Look */
        <main className="bg-bg-light min-h-screen font-prompt">
            <section className="py-6 md:py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* Header ส่วนหัวข้อ LAND: เปลี่ยน Border ทองเดิมเป็นสีส้ม Action และ Text น้ำเงินเป็น Charcoal */}
                    <div className="border-l-4 border-action pl-6 mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold text-heading uppercase tracking-tight">
                            LAND <span className="text-action">FOR SALE</span>
                        </h1>
                        <p className="text-body text-sm mt-2 font-medium">
                            Investment Opportunities & Premium Land Plots ในทำเลศักยภาพ
                        </p>
                    </div>

                    {/* ส่วนแสดงผลข้อมูล */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-32">
                            {/* Spinner สีส้ม Action */}
                            <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-action"></div>
                            <p className="mt-4 text-gray-400 font-light">กำลังค้นหาที่ดินแปลงสวย...</p>
                        </div>
                    ) : (
                        <>
                            {lands.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                                    {lands.map((item) => (
                                        <PropertyCard key={item._id} property={item} />
                                    ))}
                                </div>
                            ) : (
                                /* แสดงผลกรณีไม่มีสินค้า: ปรับเป็นสไตล์ Modern Clean */
                                <div className="text-center py-32 bg-white rounded-3xl border border-border-light shadow-sm">
                                    <div className="mb-6 flex justify-center">
                                        <div className="p-5 bg-stone-50 rounded-full">
                                            <svg className="h-16 w-16 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A2 2 0 013 15.487V6a2 2 0 011.106-1.789l5.447-2.724a2 2 0 011.894 0l5.447 2.724A2 2 0 0118 6v9.487a2 2 0 01-1.106 1.789L11.447 20a2 2 0 01-1.894 0z" />
                                            </svg>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-heading">ยังไม่มีรายการที่ดินในขณะนี้</h3>
                                    <p className="text-gray-400 mt-2 font-light max-w-md mx-auto">
                                        ขออภัยครับ ขณะนี้ยังไม่มีรายการที่ดินเปล่าที่เปิดขายในระบบ <br />
                                        ท่านสามารถลงชื่อแจ้งความต้องการไว้เพื่อให้เราช่วยจัดหาได้ครับ
                                    </p>

                                    {/* ปุ่มติดต่อ: เปลี่ยนจากน้ำเงินทอง เป็นส้ม Action/Text ขาว */}
                                    <button
                                        onClick={() => window.location.href = '/contact'}
                                        className="mt-8 px-10 py-4 bg-action text-white font-bold rounded-xl hover:bg-action-hover transition-all duration-300 shadow-lg shadow-orange-100 uppercase text-sm tracking-wider"
                                    >
                                        สอบถามข้อมูลเพิ่มเติม
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </main>
    )
}
