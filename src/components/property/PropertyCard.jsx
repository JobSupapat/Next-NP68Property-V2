"use client";

import Image from 'next/image';
import Link from 'next/link';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaCar } from 'react-icons/fa';

const PropertyCard = ({ property }) => {

    const displayImage = property.images && property.images[0] && property.images[0] !== ""
        ? property.images[0]
        : "/images/placeholder-property.jpg";

    return (
        <div className="bg-white border border-border-light shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group rounded-[32px] overflow-hidden flex flex-col h-full">

            {/* 1. Image Area */}
            <Link href={`/property/${property._id}`} className="relative aspect-[4/3] overflow-hidden block">
                <Image
                    src={displayImage}
                    alt={property.title || "Property Image"}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                />

                {/* Badge สถานะ: มนและส้ม Action */}
                <div className="absolute top-4 right-4 bg-action text-white text-[10px] font-bold py-1.5 px-4 rounded-full uppercase tracking-widest shadow-lg">
                    {property.status}
                </div>

                {/* ราคา: ปรับตำแหน่งให้ดู Modern ขึ้น (Floating Box) */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm py-2 px-5 font-bold text-heading shadow-xl rounded-2xl border-l-4 border-action">
                    <span className="text-[10px] text-gray-400 block font-medium uppercase leading-none mb-1 text-start">Price</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-lg">{new Intl.NumberFormat('th-TH').format(property.price)}</span>
                        <span className="text-[10px] font-medium uppercase text-gray-400">THB</span>
                    </div>
                </div>
            </Link>

            {/* 2. Content Area */}
            <div className="px-6 py-6 flex flex-col grow">
                <Link href={`/property/${property._id}`}>
                    <h3 className="text-heading font-bold text-lg leading-tight mb-2 group-hover:text-action transition-colors line-clamp-1">
                        {property.title}
                    </h3>
                </Link>

                <div className="flex items-start text-body text-xs mb-6">
                    <FaMapMarkerAlt className="mt-0.5 mr-2 shrink-0 text-action" />
                    <span className="line-clamp-1 font-light">{property.location}</span>
                </div>

                {/* --- Icon Area: Clean Grid Style --- */}
                <div className="mt-auto border-t border-border-light pt-5">
                    <div className="grid grid-cols-4 gap-2">
                        <div className="flex flex-col items-center">
                            <FaBed className="text-gray-500 mb-1" size={16} />
                            <span className="text-[11px] font-bold text-heading">{property.beds || 0}</span>
                        </div>
                        <div className="flex flex-col items-center border-x border-border-light">
                            <FaBath className="text-gray-500 mb-1" size={16} />
                            <span className="text-[11px] font-bold text-heading">{property.baths || 0}</span>
                        </div>
                        <div className="flex flex-col items-center border-r border-border-light">
                            <FaCar className="text-gray-500 mb-1" size={16} />
                            <span className="text-[11px] font-bold text-heading">{property.cars || 0}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <FaRulerCombined className="text-gray-500 mb-1" size={16} />
                            <span className="text-[11px] font-bold text-heading">{property.sqm || 0}</span>
                        </div>
                    </div>
                </div>

                {/* ปุ่ม View Details: Minimalist Rounded */}
                <Link
                    href={`/property/${property._id}`}
                    className="mt-6 w-full text-center py-3 bg-bg-light text-heading text-[11px] font-bold uppercase tracking-widest rounded-xl hover:bg-action hover:text-white transition-all duration-300"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default PropertyCard;