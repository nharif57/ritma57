// 1. TEMPELKAN KONFIGURASI FIREBASE ANDA DI SINI (Didapat pada Tahap 2)
const firebaseConfig = {
  apiKey: "AIzaSyA45AEyjILtTSYRHkpOTuRc8IPpTN6XZ6Q",
  authDomain: "ritma57-spenmaju.firebaseapp.com",
  databaseURL: "https://ritma57-spenmaju-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ritma57-spenmaju",
  storageBucket: "ritma57-spenmaju.firebasestorage.app",
  messagingSenderId: "596969727213",
  appId: "1:596969727213:web:45d311187004ed4a72d8e4",
  measurementId: "G-6HHFGPX5YL"
};

// 2. IDENTITAS PLATFORM
const NAMA_PLATFORM = "RITMA57";
const SUBJUDUL_PLATFORM = "Class Meeting Senam Irama Kreasi — SMPN 57 Surabaya";

// 3. DAFTAR JURI TETAP
const DATA_JURI = {
  juri1: "ARISYAHMAN BUDI KURNIAWAN",
  juri2: "MAYA KARTIKA DEWI",
  juri3: "MARINA HERMAWATI"
};

// 4. NAMA 3 ASPEK PENILAIAN
const ASPEK_PENILAIAN = {
  aspek1: "Kekompakan",
  aspek2: "Keserasian Kostum",
  aspek3: "Kreativitas Gerakan dan Lagu"
};

// 5. DAFTAR KELAS PESERTA & RENTANG NILAI
const DAFTAR_KELAS = ["9A", "9B", "9C", "9D", "9E", "9F", "9G"];
const NILAI_MIN = 0;
const NILAI_MAX = 100;

// 6. AKSES LOGIN OPERATOR & JURI (Ubah PIN sesuai kebutuhan)
// 6. AKSES LOGIN OPERATOR & JURI
const ADMIN_USERNAME = "admin57";
const PIN_ADMIN = "Spenmaju#57";
const PIN_JURI = "JuriRitma57!";


// --- JANGAN UBAH KODE DI BAWAH INI ---
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

function escapeHtml(text) {
  if (text === null || text === undefined) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
