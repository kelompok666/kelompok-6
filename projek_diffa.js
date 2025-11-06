// ==========================================
// 🩺 Aplikasi Cek Kesehatan Interaktif Terminal
// ==========================================

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Data semua pengguna
let dataOrang = [];

// Fungsi hitung BMI
function hitungBMI(berat, tinggi) {
  const m = tinggi / 100;
  return berat / (m * m);
}

// Fungsi kategori BMI untuk dewasa
function kategoriDewasa(bmi) {
  if (bmi < 16) return "Sangat Kurus";
  if (bmi < 17) return "Cukup Kurus";
  if (bmi < 18.5) return "Sedikit Kurus";
  if (bmi < 25) return "Normal (Sehat)";
  if (bmi < 30) return "Kelebihan Berat";
  if (bmi < 35) return "Obesitas I";
  if (bmi < 40) return "Obesitas II";
  return "Obesitas III (Bahaya)";
}

function cekKesehatan(umur, jenisKelamin, tinggi, berat) {
  const bmi = hitungBMI(berat, tinggi);
  let hasil = {
    umur,
    jenisKelamin,
    tinggi,
    berat,
    bmi: bmi.toFixed(2),  // membulatkan hingga 2 desimal
  };

  if (umur >= 20) {
    hasil.kategori = kategoriDewasa(bmi);
  } else {
    if (bmi < 14) hasil.kategori = "Kemungkinan underweight"; // kurus
    else if (bmi < 18) hasil.kategori = "Rentang normal (perlu cek persentil)"; // normal
    else if (bmi < 20) hasil.kategori = "Agak di atas rata-rata"; // ideal
    else hasil.kategori = "Kemungkinan overweight/obesitas";    // gemuk/obesitas
  }

  return hasil; // mengembalikan objek hasil pmkan.keshn
}