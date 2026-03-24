'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function BlogPage() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await fetch('/api/blogs');
                const data = await res.json();
                setBlogs(data);
            } catch (error) {
                console.error("Fetch Error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchBlogs();
    }, []);

    return (
        /* พื้นหลังใช้สี bg-bg-light (#fdfcfb) */
        <main className="bg-bg-light min-h-screen font-prompt pb-20">

            {/* Header Section: ปรับให้ Clean แบบ Modern Minimal */}
            <section className="py-20 bg-white border-b border-border-light">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-3xl md:text-5xl font-bold text-heading uppercase tracking-tight mb-4">
                        Our <span className="text-action">Blog</span>
                    </h1>
                    <div className="w-16 h-1 bg-action mx-auto mb-6"></div>
                    <p className="text-body font-light text-lg">Insights, News, and Property Tips in Chiang Mai</p>
                </div>
            </section>

            {/* Blog List Section */}
            <section className="py-16 max-w-5xl mx-auto px-4">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-action"></div>
                        <p className="mt-4 text-gray-400">กำลังโหลดบทความ...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-20 md:gap-32">
                        {blogs.length > 0 ? (
                            blogs.map((blog, index) => (
                                <motion.article
                                    key={blog._id}
                                    className="group"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                >
                                    {/* Image Container: ปรับความโค้งและ Shadow */}
                                    <div className="relative aspect-video rounded-[40px] overflow-hidden mb-10 shadow-2xl shadow-gray-200 bg-white border-8 border-white">
                                        {blog.image ? (
                                            <Image
                                                src={blog.image}
                                                alt={blog.title}
                                                fill
                                                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="flex items-center justify-center h-full text-gray-300">No Image Preview</div>
                                        )}
                                    </div>

                                    {/* Text Content */}
                                    <div className="space-y-5 px-4 md:px-0">
                                        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
                                            <span className="text-action">{new Date(blog.createdAt).toLocaleDateString('th-TH')}</span>
                                            <span className="w-1.5 h-1.5 bg-border-light rounded-full"></span>
                                            <span className="text-gray-400 font-medium">By {blog.author}</span>
                                        </div>

                                        <h2 className="text-2xl md:text-4xl font-bold text-heading group-hover:text-action transition-colors leading-tight tracking-tight">
                                            {blog.title}
                                        </h2>

                                        <p className="text-body leading-[1.8] font-light text-lg line-clamp-3">
                                            {blog.content}
                                        </p>

                                        <Link
                                            href={`/blog/${blog._id}`}
                                            className="inline-flex items-center gap-2 text-heading font-bold border-b-2 border-action pb-1 hover:text-action transition-all text-sm uppercase tracking-widest"
                                        >
                                            Read Full Story
                                        </Link>
                                    </div>
                                </motion.article>
                            ))
                        ) : (
                            <div className="text-center py-32 text-gray-400 bg-white rounded-[40px] border border-border-light shadow-sm">
                                <div className="text-5xl mb-4">✍️</div>
                                <p className="text-heading font-bold">ยังไม่มีบทความในขณะนี้</p>
                                <p className="text-sm font-light mt-1">คอยติดตามอัปเดตใหม่ๆ ได้ที่นี่เร็วๆ นี้</p>
                            </div>
                        )}
                    </div>
                )}
            </section>
        </main>
    )
}