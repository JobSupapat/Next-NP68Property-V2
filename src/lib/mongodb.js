import mongoose from "mongoose";
import dns from 'node:dns/promises';

dns.setServers(['1.1.1.1', '8.8.8.8']);

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    throw new Error("Please define the MONGO_URI environment variable");
}

/** * Global is used here to maintain a cached connection across hot reloads
 */
let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

async function mongodbConnect() {
    if (cached.conn) return cached.conn;

    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGO_URI).then((m) => {
            console.log('🚀 Project: NP68 MongoDB Connected Complete !');
            return m;
        });
    }

    try {
        cached.conn = await cached.promise;
    } catch (e) {
        cached.promise = null;
        console.error('❌ MongoDB Connection Error:', e);
        throw e;
    }

    return cached.conn;
}

export default mongodbConnect;