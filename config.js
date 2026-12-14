// ===== 1. KONFIGURASI FIREBASE (aman dipublikasikan; yang melindungi data adalah Rules) =====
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

// ===== 2. IDENTITAS PLATFORM =====
const NAMA_PLATFORM = "RITMA57";
const SUBJUDUL_PLATFORM = "Class Meeting Senam Irama Kreasi — SMPN 57 Surabaya";

// ===== 3. JURI =====
const DATA_JURI = {
  juri1: "ARISYAHMAN BUDI KURNIAWAN",
  juri2: "MAYA KARTIKA DEWI",
  juri3: "FANIA PUTRI KRISTANDI"
};

// Email akun di Firebase Authentication (BUKAN rahasia, boleh dilihat orang).
// Passwordnya hanya ada di Firebase, tidak pernah ditulis di kode.
const EMAIL_JURI = {
  juri1: "juri1@ritma57.id",
  juri2: "juri2@ritma57.id",
  juri3: "juri3@ritma57.id"
};
const EMAIL_ADMIN = "admin@ritma57.id";

// Foto juri (opsional): isi dengan nama file di folder yang sama, contoh "juri1.jpg"
const FOTO_JURI = { juri1: "", juri2: "", juri3: "" };

// ===== 4. ASPEK PENILAIAN =====
const ASPEK_PENILAIAN = {
  aspek1: "Kekompakan",
  aspek2: "Keserasian Kostum",
  aspek3: "Kreativitas Gerakan dan Lagu"
};

// ===== 5. KELAS & RENTANG NILAI =====
const DAFTAR_KELAS = ["9A", "9B", "9C", "9D", "9E", "9F", "9G"];
const NILAI_MIN = 0;
const NILAI_MAX = 100;

// --- JANGAN UBAH KODE DI BAWAH INI ---
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const auth = firebase.auth();

function escapeHtml(text) {
  if (text === null || text === undefined) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
