import mongoose from "mongoose";

const PropertySchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    price: { type: Number, required: true },
    type: { type: String, enum: ['House', 'Condo', 'Land'], required: true },
    status: { type: String, enum: ['Sale', 'Rent', 'Sale & Rent'], required: true },
    zone: { type: String, required: true, uppercase: true, trim: true },
    location: { type: String, required: true, trim: true },
    beds: Number,
    baths: Number,
    cars: Number,
    sqm: Number,
    images: [String],
    isFeatured: { type: Boolean, default: false },
    isPetFriendly: { type: Boolean, default: false },

    // ✅ ปรับปรุง Private Note ให้รองรับลูกค้าหลายคนพร้อมเบอร์โทร
    privateNote: {
        ownerName: { type: String, default: "" },
        ownerPhone: { type: String, default: "" },
        appointments: [
            {
                customerName: { type: String, default: "" },
                customerPhone: { type: String, default: "" }, // ✅ เพิ่มฟิลด์นี้
                appDate: { type: String, default: "" },
                appTime: { type: String, default: "" },
                createdAt: { type: Date, default: Date.now }
            }
        ]
    },

    createdAt: { type: Date, default: Date.now }
}, {
    strict: true,
    timestamps: true
});

if (mongoose.models.Property) {
    delete mongoose.models.Property;
}

export default mongoose.model("Property", PropertySchema);