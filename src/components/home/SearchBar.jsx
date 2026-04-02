"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const SearchBar = () => {
    const router = useRouter();
    const [zones, setZones] = useState([]); // สำหรับเก็บรายชื่อโซนจาก DB
    const [filter, setFilter] = useState({
        status: 'all',
        type: 'Property Type',
        zone: 'All Zones',
        beds: 'Bedrooms',
        priceRange: 'Any Price'
    });

    // ดึงรายชื่อโซนทั้งหมดที่มีใน Database มาทำเป็นตัวเลือก
    useEffect(() => {
        const fetchZones = async () => {
            try {
                const res = await fetch('/api/properties');
                const data = await res.json();
                if (Array.isArray(data)) {
                    // ดึงฟิลด์ zone ออกมา, ตัดช่องว่าง, และเอาค่าที่ไม่ซ้ำกัน (Unique)
                    const uniqueZones = [...new Set(data.map(item => item.zone))].filter(Boolean).sort();
                    setZones(uniqueZones);
                }
            } catch (err) {
                console.error("Failed to fetch zones", err);
            }
        };
        fetchZones();
    }, []);

    const handleSearch = () => {
        const params = new URLSearchParams();
        if (filter.status !== 'all') params.append('status', filter.status);
        if (filter.type !== 'Property Type') params.append('type', filter.type);
        if (filter.zone !== 'All Zones') params.append('zone', filter.zone);
        if (filter.beds !== 'Bedrooms') params.append('beds', filter.beds);
        if (filter.priceRange !== 'Any Price') params.append('price', filter.priceRange);

        router.push(`/search-result?${params.toString()}`);
    };

    return (
        <section className="w-full bg-white py-6 min-[1201px]:py-8 relative z-20 min-[1201px]:-mt-10 font-prompt">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 min-[1201px]:px-8">

                {/* 1. Status Tabs */}
                <div className="flex">
                    {['all', 'rent', 'sale'].map((s) => (
                        <button
                            key={s}
                            onClick={() => setFilter({ ...filter, status: s })}
                            className={`px-6 py-2.5 text-sm font-bold transition-all uppercase tracking-wider cursor-pointer ${filter.status === s ? 'bg-action text-white' : 'bg-primary text-white hover:bg-primary-hover'}`}
                        >
                            {s === 'all' ? 'All Status' : `For ${s}`}
                        </button>
                    ))}
                </div>

                {/* 2. Main Search Area - ปรับเหลือ 5 คอลัมน์เพราะเอา ID ออก */}
                <div className="bg-white p-4 shadow-[0_15px_40px_rgba(0,0,0,0.12)] border border-border-light rounded-b-xl min-[1201px]:rounded-tr-xl">
                    <div className="grid grid-cols-1 min-[1201px]:grid-cols-5 gap-2 min-[1201px]:gap-0">

                        {/* 1. Property Type */}
                        <div className="relative min-[1201px]:border-r border-gray-200">
                            <select
                                className="w-full h-full border border-gray-200 min-[1201px]:border-0 py-4 px-3 text-[13px] text-gray-600 appearance-none focus:outline-none bg-white cursor-pointer hover:bg-gray-50 transition-colors"
                                value={filter.type}
                                onChange={(e) => setFilter({ ...filter, type: e.target.value })}
                            >
                                <option>Property Type</option>
                                <option value="House">House</option>
                                <option value="Condo">Condo</option>
                                <option value="Land">Land</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[8px] text-gray-400">▼</div>
                        </div>

                        {/* 2. Zone */}
                        <div className="relative min-[1201px]:border-r border-gray-200">
                            <select
                                className="w-full h-full border border-gray-200 min-[1201px]:border-0 py-4 px-3 text-[13px] text-gray-600 appearance-none focus:outline-none bg-white cursor-pointer hover:bg-gray-50 transition-colors"
                                value={filter.zone}
                                onChange={(e) => setFilter({ ...filter, zone: e.target.value })}
                            >
                                <option>All Zones</option>
                                {zones.map(z => (
                                    <option key={z} value={z}>{z}</option>
                                ))}
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[8px] text-gray-400">▼</div>
                        </div>

                        {/* 3. Bedrooms (1, 2, 3, 4, 4+) */}
                        <div className="relative min-[1201px]:border-r border-gray-200">
                            <select
                                className="w-full h-full border border-gray-200 min-[1201px]:border-0 py-4 px-3 text-[13px] text-gray-600 appearance-none focus:outline-none bg-white cursor-pointer hover:bg-gray-50 transition-colors"
                                value={filter.beds}
                                onChange={(e) => setFilter({ ...filter, beds: e.target.value })}
                            >
                                <option>Bedrooms</option>
                                <option value="1">1 Bedroom</option>
                                <option value="2">2 Bedrooms</option>
                                <option value="3">3 Bedrooms</option>
                                <option value="4">4 Bedrooms</option>
                                <option value="4+">4+ Bedrooms</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[8px] text-gray-400">▼</div>
                        </div>

                        {/* 4. Price Range */}
                        <div className="relative">
                            <select
                                className="w-full h-full border border-gray-200 min-[1201px]:border-0 py-4 px-3 text-[13px] text-gray-600 appearance-none focus:outline-none bg-white cursor-pointer hover:bg-gray-50 transition-colors"
                                value={filter.priceRange}
                                onChange={(e) => setFilter({ ...filter, priceRange: e.target.value })}
                            >
                                <option>Any Price</option>
                                <option value="under-500k">Under 500,000</option>
                                <option value="500k-1m">500,000 - 1,000,000</option>
                                <option value="1m-2m">1,000,000 - 2,000,000</option>
                                <option value="2m-3m">2,000,000 - 3,000,000</option>
                                <option value="3m-4m">3,000,000 - 4,000,000</option>
                                <option value="4m-5m">4,000,000 - 5,000,000</option>
                                <option value="over-5m">Over 5,000,000</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[8px] text-gray-400">▼</div>
                        </div>

                        {/* 5. Search Button */}
                        <div className="min-[1201px]:pl-4">
                            <button
                                onClick={handleSearch}
                                className="w-full h-full bg-primary hover:bg-action text-white font-bold py-4 px-4 flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-[0.98] shadow-md hover:shadow-lg"
                            >
                                <span className="text-sm tracking-[0.2em] uppercase">Search</span>
                            </button>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default SearchBar;