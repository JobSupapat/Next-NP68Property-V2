'use client'
import React, { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import SearchBar from '@/components/home/SearchBar'
import PropertyCard from '@/components/property/PropertyCard'

function SearchResultContent() {
    const searchParams = useSearchParams();
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    // 1. ดึงค่าจาก URL
    const status = searchParams.get('status');
    const type = searchParams.get('type');
    const zone = searchParams.get('zone'); // ✅ รับค่า zone จากพารามิเตอร์
    const beds = searchParams.get('beds');
    const priceRange = searchParams.get('price');

    useEffect(() => {
        const fetchAndFilter = async () => {
            setLoading(true);

            // ✅ บังคับให้เพจเลื่อนขึ้นบนสุดทันทีที่เริ่มค้นหา/เปลี่ยนหน้า
            window.scrollTo(0, 0);

            try {
                const res = await fetch('/api/properties');
                const data = await res.json();

                if (Array.isArray(data)) {
                    const filtered = data.filter(item => {
                        // --- Logic การกรองข้อมูล ---

                        // กรอง Status (all, rent, sale)
                        const matchStatus = !status || status === 'all' || item.status.toLowerCase() === status.toLowerCase();

                        // กรอง Type (House, Condo, Land)
                        const matchType = !type || type === 'Property Type' || item.type === type;

                        // ✅ กรอง Zone (Case-Insensitive Match ตามกฎของ Director)
                        let matchZone = true;
                        if (zone && zone !== 'All Zones') {
                            const dbZone = item.zone ? item.zone.trim().toUpperCase() : "";
                            const urlZone = zone.trim().toUpperCase();
                            matchZone = dbZone === urlZone;
                        }

                        // กรอง Bedrooms (1, 2, 3, 4, 4+)
                        let matchBeds = true;
                        if (beds && beds !== 'Bedrooms') {
                            if (beds === '4+') {
                                matchBeds = item.beds >= 4;
                            } else {
                                matchBeds = item.beds === Number(beds);
                            }
                        }

                        // กรอง Price Range (ช่วงราคา)
                        let matchPrice = true;
                        if (priceRange && priceRange !== 'Any Price') {
                            const price = item.price;
                            switch (priceRange) {
                                case 'under-500k': matchPrice = price < 500000; break;
                                case '500k-1m': matchPrice = price >= 500000 && price <= 1000000; break;
                                case '1m-2m': matchPrice = price > 1000000 && price <= 2000000; break;
                                case '2m-3m': matchPrice = price > 2000000 && price <= 3000000; break;
                                case '3m-4m': matchPrice = price > 3000000 && price <= 4000000; break;
                                case '4m-5m': matchPrice = price > 4000000 && price <= 5000000; break;
                                case 'over-5m': matchPrice = price > 5000000; break;
                                default: matchPrice = true;
                            }
                        }

                        return matchStatus && matchType && matchZone && matchBeds && matchPrice;
                    });

                    setProperties(filtered);
                }
            } catch (error) {
                console.error("Search Logic Error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAndFilter();
    }, [searchParams, zone]); // ✅ เพิ่ม zone ใน dependency

    return (
        <main className="bg-white min-h-screen font-prompt">
            {/* วาง Search Bar ไว้ใต้ Navbar (หน้า Search Result จะไม่มี Margin ติดลบ) */}
            <div className="bg-gray-50 border-b pt-4">
                <SearchBar isInsidePage={true} />
            </div>

            <section className="py-12 md:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-[#001b47] uppercase tracking-wider">
                                {zone && zone !== 'All Zones' ? `Zone: ${zone}` : "Search Results"}
                            </h1>
                            <p className="text-gray-500 text-sm mt-1">
                                พบรายการที่ตรงกับการค้นหาของคุณ <span className="font-bold text-action">{properties.length}</span> รายการ
                            </p>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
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
                                <div className="text-center py-32 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                    <p className="text-gray-400 text-lg italic">ไม่พบผลลัพธ์ที่ตรงกับเงื่อนไขของคุณ ลองปรับการค้นหาใหม่อีกครั้งนะครับ</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </main>
    )
}

export default function SearchResultPage() {
    return (
        <Suspense fallback={<div className="p-20 text-center">Loading Content...</div>}>
            <SearchResultContent />
        </Suspense>
    )
}