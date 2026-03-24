import mongoose from "mongoose";

const PropertySchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true }, // ✅ มั่นใจว่าเป็น String และตัดช่องว่างหัวท้าย
    price: { type: Number, required: true },
    type: { type: String, enum: ['House', 'Condo', 'Land'], required: true },
    status: { type: String, enum: ['Sale', 'Rent'], required: true },
    zone: { type: String, required: true, uppercase: true, trim: true },
    location: { type: String, required: true, trim: true },
    beds: Number,
    baths: Number,
    cars: Number,
    sqm: Number,
    images: [String],
    isFeatured: { type: Boolean, default: false },
    isPetFriendly: { type: Boolean, default: false }, // ✅ เพิ่มฟิลด์นี้
    createdAt: { type: Date, default: Date.now }
}, {
    strict: true,
    timestamps: true // ช่วยไล่ Check เวลาบันทึกได้ง่ายขึ้น
});

// 📌 Senior Trick: ลบ Model เดิมออกจาก Cache ของ Mongoose ก่อนเพื่อบังคับใช้ Schema ล่าสุด
if (mongoose.models.Property) {
    delete mongoose.models.Property;
}

export default mongoose.model("Property", PropertySchema);