import { Prompt, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from '@/components/common/Footer'
import mongodbConnect from "@/lib/mongodb";
import { Providers } from "@/components/common/Providers"; // 📌 นำเข้า Providers ที่เราจะสร้าง
import ContactSticky from "@/components/common/ContactSticky";

// เซ็ตฟอนต์ Prompt
const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-prompt",
  display: "swap",
});

// เซ็ตฟอนต์ Inter
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "NP68 PROPERTY | Real Estate in Chiang Mai",
  description: "Professional Service, Reliable Results",
};

export default async function RootLayout({ children }) {
  // เชื่อมต่อ MongoDB ตั้งแต่ระดับ Layout
  await mongodbConnect();

  return (
    <html lang="en">
      <body className={`${prompt.variable} ${inter.variable} font-sans antialiased text-heading`}>
        <Providers>
          <Navbar />
          {/* ✅ เพิ่ม div หุ้ม children และใส่ pt (padding-top) ให้เท่ากับความสูง Navbar */}
          {/* Navbar เราสูงประมาณ 60px - 100px (h-15 ถึง h-25) ดังนั้น pt-15 หรือ pt-25 จะช่วยได้ */}
          <div className="pt-10 min-[1201px]:pt-15">
            <main>{children}</main>
          </div>
          <Footer />

          {/* ✅ แถบติดต่อแอดมิน Dynamic 100% */}
          <ContactSticky />

        </Providers>
      </body>
    </html>
  );
}