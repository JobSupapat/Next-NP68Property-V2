'use client'
import React, { useState } from 'react'
import Swal from 'sweetalert2' // ✅ นำเข้า SweetAlert2

// Helper สำหรับจัดการตัวเลข
const formatNumber = (val) => {
    if (!val) return "";
    const num = val.toString().replace(/,/g, "");
    if (isNaN(num)) return "";
    return Number(num).toLocaleString('en-US');
};

const cleanNumber = (val) => val.toString().replace(/,/g, "");

const CustomSelect = ({ placeholder, options, onChange, value }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="relative w-full">
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="w-full p-4 bg-white border border-gray-200 rounded-lg text-sm cursor-pointer flex justify-between items-center transition-all focus-within:border-action"
            >
                <span className={value ? "text-heading" : "text-gray-500"}>
                    {value || placeholder}
                </span>
                <span className="text-[10px] text-gray-400">{isOpen ? "▲" : "▼"}</span>
            </div>
            {isOpen && (
                <ul className="absolute left-0 top-[110%] w-full bg-white border border-gray-200 rounded-lg shadow-xl z-[60] overflow-hidden">
                    {options.map((opt) => (
                        <li
                            key={opt}
                            onClick={() => {
                                onChange(opt);
                                setIsOpen(false);
                            }}
                            className="p-4 text-sm text-heading hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0 transition-colors"
                        >
                            {opt}
                        </li>
                    ))}
                </ul>
            )}
            {isOpen && <div className="fixed inset-0 z-[55]" onClick={() => setIsOpen(false)}></div>}
        </div>
    );
};

const EnquiryFormOnly = () => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        propertyType: '',
        saleOrRent: '',
        location: '',
        budget: '',
        name: '',
        phone: '',
        email: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const dataToSubmit = {
            ...formData,
            budget: cleanNumber(formData.budget)
        };

        try {
            const res = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dataToSubmit),
            });

            if (res.ok) {
                // ✅ เปลี่ยนจาก alert() เป็น Swal.fire (Mobile First Design)
                Swal.fire({
                    title: 'ส่งข้อมูลสำเร็จ!',
                    text: 'เราได้รับข้อมูลของคุณแล้ว และจะติดต่อกลับโดยเร็วที่สุดครับ',
                    icon: 'success',
                    confirmButtonColor: '#e36c2f', // สี Action ส้มอิฐ
                    confirmButtonText: 'ตกลง',
                    customClass: {
                        popup: 'rounded-[2rem]', // มนพิเศษสไตล์ NP68
                        title: 'font-prompt text-heading',
                        htmlContainer: 'font-prompt text-body'
                    }
                });

                setFormData({ propertyType: '', saleOrRent: '', location: '', budget: '', name: '', phone: '', email: '' });
            } else {
                throw new Error('Failed to send enquiry');
            }
        } catch (error) {
            console.error(error);
            // ✅ แจ้งเตือนกรณี Error
            Swal.fire({
                title: 'เกิดข้อผิดพลาด',
                text: 'ขออภัยครับ ไม่สามารถส่งข้อมูลได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง',
                icon: 'error',
                confirmButtonColor: '#1a1a1a', // สี Primary Charcoal
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-primary py-2 px-4">
            <div className="max-w-xl mx-auto bg-white p-6 sm:p-8 mt-5 rounded-xl border border-white/10 shadow-2xl relative">
                <h3 className="text-lg sm:text-3xl font-bold text-heading mb-6 text-center tracking-tight">
                    Real Estate Enquiry Form
                </h3>
                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <CustomSelect
                        placeholder="Select property type"
                        options={["House", "Condo", "Land"]}
                        value={formData.propertyType}
                        onChange={(val) => setFormData({ ...formData, propertyType: val })}
                    />
                    <CustomSelect
                        placeholder="Select sale or rent"
                        options={["For Sale", "For Rent"]}
                        value={formData.saleOrRent}
                        onChange={(val) => setFormData({ ...formData, saleOrRent: val })}
                    />
                    <CustomSelect
                        placeholder="Select Location"
                        options={["Chiang Mai", "Bangkok"]}
                        value={formData.location}
                        onChange={(val) => setFormData({ ...formData, location: val })}
                    />
                    <input
                        type="text" placeholder="Budget (e.g. 1,000,000)"
                        value={formData.budget}
                        onChange={(e) => {
                            const rawValue = e.target.value.replace(/[^0-9]/g, "");
                            setFormData({ ...formData, budget: formatNumber(rawValue) });
                        }}
                        className="w-full p-4 bg-white border border-gray-200 rounded-lg text-sm focus:border-action outline-none transition-all"
                    />
                    <input
                        type="text" placeholder="Name" required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-4 bg-white border border-gray-200 rounded-lg text-sm focus:border-action outline-none transition-all"
                    />
                    <input
                        type="text" placeholder="Phone" required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full p-4 bg-white border border-gray-200 rounded-lg text-sm focus:border-action outline-none transition-all"
                    />
                    <input
                        type="email" placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-4 bg-white border border-gray-200 rounded-lg text-sm focus:border-action outline-none transition-all"
                    />
                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-action hover:bg-action-hover text-white font-bold uppercase tracking-[0.2em] text-sm transition-all active:scale-[0.98] shadow-lg rounded-lg disabled:bg-gray-400"
                        >
                            {loading ? "Sending..." : "Submit"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EnquiryFormOnly;