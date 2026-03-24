'use client'
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await signIn('credentials', {
                username,
                password,
                redirect: false
            });

            if (res?.error) {
                setError("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
                setLoading(false);
            } else {
                router.push('/');
                router.refresh();
            }
        } catch (err) {
            setError("เกิดข้อผิดพลาดในการเชื่อมต่อระบบ");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[85vh] flex items-center justify-center bg-gray-50 font-prompt px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">

                <div className="bg-primary p-8 text-center">
                    <div className="inline-block p-3 bg-white rounded-full mb-4 shadow-inner">
                        <Image src="/images/NP68_logo_AllBlack.png" alt="NP68 Logo" width={80} height={40} className="object-contain" />
                    </div>
                    <h1 className="text-white text-xl font-bold uppercase tracking-widest">Admin Login</h1>
                    <p className="text-blue-200 text-[10px] mt-1 uppercase tracking-tight">Management System</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {error && (
                        <div className="bg-red-50 text-red-600 text-xs p-4 rounded-lg border border-red-100 font-bold flex items-center gap-2">
                            <span>⚠️</span> {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        <div>
                            <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1">Username</label>
                            <input
                                type="text"
                                className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-action focus:ring-1 focus:ring-action transition-all text-sm"
                                placeholder="admin_np68"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-action focus:ring-1 focus:ring-action transition-all text-sm pr-12"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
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
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all shadow-lg ${loading
                            ? 'bg-gray-300 cursor-not-allowed'
                            : 'bg-primary text-white hover:bg-action hover:text-primary active:scale-[0.98] shadow-primary/20'
                            }`}
                    >
                        {loading ? 'Authenticating...' : 'Sign In'}
                    </button>

                    {/* 🔒 [REGISTER LINK REMOVED] - ปิดตามคำสั่ง PM */}
                </form>

                <div className="p-4 bg-gray-50 text-center border-t border-gray-100">
                    <p className="text-[9px] text-gray-400 uppercase font-medium">
                        Property of NP68 Property
                    </p>
                </div>
            </div>
        </div>
    );
}