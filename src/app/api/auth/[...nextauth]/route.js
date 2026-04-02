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

                const user = await User.findOne({ username: credentials.username }).lean();

                if (!user) throw new Error("ไม่พบชื่อผู้ใช้งานนี้");

                const isPasswordMatch = await bcrypt.compare(credentials.password, user.password);
                if (!isPasswordMatch) throw new Error("รหัสผ่านไม่ถูกต้อง");

                return {
                    id: user._id.toString(),
                    name: user.username,
                    image: user.image || ""
                };
            }
        })
    ],
    // ✅ เพิ่ม Callbacks เพื่อทำระบบ Auto-Sync ข้อมูลจาก Database
    callbacks: {
        async jwt({ token, user, trigger, session }) {
            // ถ้ามีการสั่ง update() จากหน้า Profile
            if (trigger === "update" && session?.user?.image) {
                token.picture = session.user.image;
            }

            // ดึงข้อมูลสดๆ จาก DB ทุกครั้งที่มีการตรวจสอบ Token (ทำให้รูปเปลี่ยนทันที)
            if (token?.name) {
                await mongodbConnect();
                const dbUser = await User.findOne({ username: token.name }).lean();
                if (dbUser) {
                    token.picture = dbUser.image;
                }
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.image = token.picture; // ✅ ส่งรูปจาก Token เข้าสู่ Session
            }
            return session;
        }
    },
    session: { strategy: "jwt" },
    secret: process.env.NEXTAUTH_SECRET,
    pages: { signIn: "/login" },
});

export { handler as GET, handler as POST };