const mongoose = require('mongoose');
const ActivitySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Judul Aktivitas wajib diisi'],
        trim: true,
        maxlength: [100, 'Judul tidak boleh lebih dari 100 karakter']
    },
    description: {
        type: String,
        required: [true, 'Deskripsi wajib diisi']
    },
    category: {
        type: String,
        required: [true, 'Kategori wajib diisi'],
        enum: ['Lingkungan', 'Pendidikan', 'Sosial', 'Kesehatan', 'Lainnya'],
    },
    location: {
        type: String,
        required: [true, 'Lokasi wajib diisi']
    },
    date: {
        type: Date, 
        required: [true, 'Tanggal wajib diisi']
    },
    timeDetail: {
        type: String, 
        required: [true, 'Detail waktu wajib diisi']
    },
    price: {
        type: String, 
    },
    priceType: {
        type: String,
        enum: ['Gratis', 'Berbayar'],
        default: 'Gratis'
    },
    image: {
        type: String, 
        default: 'placeholder.jpg'
    },
    status: {
        type: String,
        enum: ['Mendatang', 'Selesai', 'Dibatalkan', 'Draft'],
        default: 'Draft' 
    },
    targetVolunteers: {
        type: Number,
        default: 10 
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Activity = mongoose.model('Activity', ActivitySchema);
module.exports = Activity;