'use client'
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // 📌 ต้องมี react-icons นะครับ

export default function RegisterPage() {
    const [form, setForm] = useState({ username: '', password: '', confirmPassword: '' });
    const [showPassword, setShowPassword] = useState(false); // 📌 สำหรับสลับการมองเห็นรหัสผ่าน
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (form.password.length < 6) {
            return setError("รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร");
        }

        if (form.password !== form.confirmPassword) {
            return setError("รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน");
        }

        setLoading(true);
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                body: JSON.stringify({ username: form.username, password: form.password }),
                headers: { 'Content-Type': 'application/json' }
            });

            const data = await res.json();

            if (res.ok) {
                alert("สร้างบัญชีผู้ใช้งานสำเร็จแล้ว!");
                router.push('/login');
            } else {
                setError(data.error || "ไม่สามารถสมัครสมาชิกได้");
                setLoading(false);
            }
        } catch (err) {
            setError("เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[85vh] flex items-center justify-center bg-gray-50 font-prompt px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-primary uppercase tracking-tighter">Create Admin</h2>
                    <div className="w-12 h-1 bg-action mx-auto mt-2"></div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {error && (
                        <div className="p-4 text-xs bg-red-50 text-red-500 rounded-xl border border-red-100 font-bold flex items-center gap-2">
                            <span>⚠️</span> {error}
                        </div>
                    )}

                    {/* Username Field */}
                    <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1 tracking-wider">Desired Username</label>
                        <input
                            type="text"
                            className="w-full p-3.5 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all text-sm"
                            placeholder="เช่น admin_nutcharee" // 📌 Placeholder
                            onChange={(e) => setForm({ ...form, username: e.target.value })}
                            required
                        />
                    </div>

                    {/* Password Field */}
                    <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1 tracking-wider">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"} // 📌 สลับประเภท input
                                className="w-full p-3.5 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all text-sm pr-12"
                                placeholder="ตั้งรหัสผ่าน (6 ตัวขึ้นไป)" // 📌 Placeholder
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors focus:outline-none"
                            >
                                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password Field */}
                    <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1 tracking-wider">Confirm Password</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            className="w-full p-3.5 border border-gray-200 rounded-xl outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all text-sm"
                            placeholder="พิมพ์รหัสผ่านอีกครั้งให้ตรงกัน" // 📌 Placeholder
                            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                            required
                        />
                    </div>

                    <button
                        disabled={loading}
                        className={`w-full py-4 bg-primary text-white rounded-xl font-bold shadow-lg hover:bg-opacity-95 transition-all uppercase tracking-widest text-sm ${loading ? 'opacity-50 cursor-not-allowed' : 'active:scale-[0.98]'}`}
                    >
                        {loading ? "Creating Account..." : "Confirm Register"}
                    </button>
                </form>

                <div className="mt-8 text-center border-t border-gray-50 pt-6">
                    <Link href="/login" className="text-xs text-gray-400 font-medium hover:text-primary transition-colors">
                        ALREADY HAVE AN ACCOUNT? <span className="text-primary font-bold ml-1">SIGN IN</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}