import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema({
    propertyType: String,
    saleOrRent: String,
    location: String,
    budget: String,
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: String,
    submittedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Lead || mongoose.model("Lead", LeadSchema);