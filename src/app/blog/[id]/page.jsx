'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { FaFacebookF, FaLine } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi' // นำเข้า Icon Email ที่ดู Modern

export default function BlogDetailPage() {
    const params = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlogDetail = async () => {
            try {
                const res = await fetch('/api/blogs');
                const data = await res.json();
                const foundBlog = data.find(item => item._id === params.id);
                setBlog(foundBlog);
            } catch (error) {
                console.error("Fetch Detail Error:", error);
            } finally {
                setLoading(false);
            }
        };
        if (params.id) fetchBlogDetail();
    }, [params.id]);

    // --- 🛠️ ฟังก์ชันสำหรับจัดการการแชร์ (Facebook, LINE, Email) ---
    const handleShare = (platform) => {
        if (typeof window === 'undefined') return;

        const currentUrl = window.location.href;
        const encodedUrl = encodeURIComponent(currentUrl);
        const blogTitle = blog?.title || "NP68 Property Blog";
        const encodedTitle = encodeURIComponent(blogTitle);

        let shareUrl = '';

        if (platform === 'facebook') {
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
            window.open(shareUrl, '_blank', 'width=600,height=450');
        } else if (platform === 'line') {
            shareUrl = `https://social-plugins.line.me/lineit/share?url=${encodedUrl}&text=${encodedTitle}`;
            window.open(shareUrl, '_blank', 'width=600,height=450');
        } else if (platform === 'email') {
            // ✅ ใช้ mailto เพื่อเรียกแอป Email ในเครื่อง
            shareUrl = `mailto:?subject=${encodedTitle}&body=I found this interesting article on NP68 Property: ${encodedUrl}`;
            window.location.href = shareUrl;
        }
    };

    if (loading) return <div className="text-center py-32 font-prompt text-gray-400 animate-pulse">กำลังเปิดอ่านบทความ...</div>;
    if (!blog) return <div className="text-center py-32 font-prompt text-heading text-xl">ไม่พบเนื้อหาบทความที่คุณต้องการ</div>;

    return (
        <main className="bg-bg-light min-h-screen font-prompt pb-32">

            {/* Top Navigation */}
            <div className="max-w-4xl mx-auto px-4 pt-16">
                <Link href="/blog" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-action transition-colors flex items-center gap-3 group">
                    <span className="text-xl transition-transform group-hover:-translate-x-1">←</span> Back to our blog
                </Link>
            </div>

            <article className="max-w-4xl mx-auto px-4 mt-12">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-16 text-center"
                >
                    <div className="flex justify-center items-center gap-4 text-xs font-bold text-action mb-6 uppercase tracking-[0.3em]">
                        <span>{new Date(blog.createdAt).toLocaleDateString('th-TH')}</span>
                        <span className="w-1.5 h-1.5 bg-border-light rounded-full"></span>
                        <span className="text-gray-400 font-medium">By {blog.author}</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-heading leading-[1.2] tracking-tight">
                        {blog.title}
                    </h1>
                </motion.div>

                {/* Hero Image: White Framed Style */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative aspect-video rounded-[50px] overflow-hidden mb-20 shadow-2xl border-[12px] border-white"
                >
                    <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>

                {/* Content Area */}
                <div className="max-w-3xl mx-auto">
                    <div className="text-body leading-[2.2] whitespace-pre-wrap font-light text-lg md:text-xl italic border-l-4 border-action pl-8 mb-12">
                        ร่วมแบ่งปันสาระดีๆ จาก NP68 Property ให้กับเพื่อนและครอบครัวของคุณผ่านช่องทางโซเชียลหรืออีเมล
                    </div>

                    <div className="text-body leading-[2] whitespace-pre-wrap font-light text-lg md:text-xl">
                        {blog.content}
                    </div>

                    {/* ✅ Footer / Share Section: Added Email Channel */}
                    <div className="mt-24 pt-12 border-t border-border-light flex flex-col items-center">
                        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.4em] mb-8">Share this story</p>
                        <div className="flex gap-6">
                            {/* Facebook Share */}
                            <button
                                onClick={() => handleShare('facebook')}
                                className="w-14 h-14 rounded-2xl bg-white border border-border-light flex items-center justify-center text-heading hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-all shadow-sm active:scale-95"
                                title="Share on Facebook"
                            >
                                <FaFacebookF className="text-xl" />
                            </button>

                            {/* LINE Share */}
                            <button
                                onClick={() => handleShare('line')}
                                className="w-14 h-14 rounded-2xl bg-white border border-border-light flex items-center justify-center text-heading hover:bg-[#06C755] hover:text-white hover:border-[#06C755] transition-all shadow-sm active:scale-95"
                                title="Share on LINE"
                            >
                                <FaLine className="text-2xl" />
                            </button>

                            {/* Email Share: New Button */}
                            <button
                                onClick={() => handleShare('email')}
                                className="w-14 h-14 rounded-2xl bg-white border border-border-light flex items-center justify-center text-heading hover:bg-action hover:text-white hover:border-action transition-all shadow-sm active:scale-95"
                                title="Share via Email"
                            >
                                <HiOutlineMail className="text-3xl" />
                            </button>
                        </div>
                    </div>
                </div>

            </article>
        </main>
    )
}