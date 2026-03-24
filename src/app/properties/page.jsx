'use client'
import React, { useState, useEffect } from 'react'
import PropertyCard from '@/components/property/PropertyCard'

export default function AllPropertiesPage() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await fetch('/api/properties');
                const data = await response.json();
                if (Array.isArray(data)) {
                    setProperties(data);
                }
            } catch (error) {
                console.error("Fetch all properties error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProperties();
    }, []);

    return (
        <main className="bg-bg-light min-h-screen font-prompt">

            {/* Header Section */}
            <section className="bg-white border-b border-border-light py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-3xl md:text-5xl font-bold text-heading uppercase tracking-tight mb-6">
                        All <span className="text-action">Properties</span>
                    </h1>
                    <div className="w-20 h-1 bg-action mx-auto mb-6"></div>
                    <p className="text-body font-light max-w-2xl mx-auto leading-relaxed text-lg">
                        สัมผัสประสบการณ์การอยู่อาศัยที่เหนือระดับ กับคอลเลกชันบ้านเดี่ยว คอนโดมิเนียม และที่ดินระดับพรีเมียมในทำเลศักยภาพทั่วประเทศ
                    </p>
                </div>
            </section>

            {/* List Section */}
            <section className="py-12 md:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="flex justify-between items-center mb-12 border-b border-border-light pb-6">
                        <span className="text-body text-sm font-medium">
                            Showing <span className="text-action font-bold">{properties.length}</span> luxury properties
                        </span>

                        {/* 🛠️ FUTURE FEATURE: GRID/MAP VIEW (ซ่อนไว้ก่อนตามคำสั่ง PM)
                        <div className="hidden md:flex gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                            <span className="text-action cursor-pointer">Grid View</span>
                            <span className="hover:text-heading cursor-pointer transition-colors">Map View</span>
                        </div> 
                        */}
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-32">
                            <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-action"></div>
                            <p className="mt-4 text-gray-400 font-light">กำลังรวบรวมข้อมูลทรัพย์สิน...</p>
                        </div>
                    ) : (
                        <>
                            {properties.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                                    {properties.map((item) => (
                                        <PropertyCard key={item._id} property={item} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-32 bg-white rounded-3xl border border-border-light shadow-sm">
                                    <div className="text-6xl mb-6">🏘️</div>
                                    <h3 className="text-xl font-bold text-heading">ไม่พบข้อมูลทรัพย์สินในขณะนี้</h3>
                                    <p className="text-gray-400 mt-2 font-light">ขออภัยครับ ขณะนี้ยังไม่มีรายการประกาศในระบบ</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </main>
    )
}