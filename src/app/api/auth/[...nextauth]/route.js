import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import mongodbConnect from "@/lib/mongodb";
import User from "@/lib/models/User";
import bcrypt from "bcryptjs";

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                username: { label: "Username", type: "text" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                await mongodbConnect();

                // เพิ่ม .lean() เพื่อให้ได้ข้อมูลแบบ Plain Object
                const user = await User.findOne({ username: credentials.username }).lean();

                if (!user) throw new Error("ไม่พบชื่อผู้ใช้งานนี้");

                const isPasswordMatch = await bcrypt.compare(credentials.password, user.password);
                if (!isPasswordMatch) throw new Error("รหัสผ่านไม่ถูกต้อง");

                // แปลง _id เป็น String ให้ชัดเจน
                return {
                    id: user._id.toString(),
                    name: user.username
                };
            }
        })
    ],
    session: { strategy: "jwt" },
    secret: process.env.NEXTAUTH_SECRET,
    pages: { signIn: "/login" }, // กำหนดหน้า Custom Login
});

export { handler as GET, handler as POST };