return hasil;

// ==========================================
// 🧭 Fungsi input dengan validasi kelamin
// ==========================================
function mulaiInput() {
  console.log("\n=== APLIKASI CEK KESEHATAN ===");

  rl.question("Masukkan nama Anda: ", (nama) => {
    rl.question("Masukkan umur (tahun): ",    (umurStr) => { 
      inputKelamin((kelamin) => {
        rl.question("Masukkan tinggi badan (cm): ", (tinggiStr) => {
          rl.question("Masukkan berat badan (kg): ", (beratStr) => {
            const umur = parseInt(umurStr);
            const tinggi = parseFloat(tinggiStr);
            const berat = parseFloat(beratStr);

            if (!umur || !tinggi || !berat) {
              console.log("❌ Data tidak valid. Coba lagi.");
              return mulaiInput();          
            }

            const hasil = cekKesehatan(umur, kelamin, tinggi, berat);
            hasil.nama = nama;
            dataOrang.push(hasil);

            rl.question("Masukkan tinggi badan (cm): ", (tinggiStr) => {
  const hasil = cekkesehatan(umur, kelamin, tinggi, berat);
  hasil.nama = nama;
  dataOrang.push(hasil);

            console.log("\n=== HASIL CEK ===");
            console.log(Nama          : ${hasilnama});
            console.log(Umur          : ${hasilumurtahun});
            console.log(Jenis Kelamin : ${hasil.jenisKelamin});
            console.log(Tinggi        : ${hasil.tinggi} cm);
            console.log(Berat         : ${hasil.berat} kg);
            console.log(BMI           : ${hasil.bmi});
            console.log(Kategori      : ${hasil.kategori});

            tanyaLanjut();
          });
        });
      });
    });
  });
}

// ==========================================
// 🔄 Fungsi input kelamin (ulang sampai benar)
// ==========================================
function inputKelamin(callback) {
  rl.question("Masukkan jenis kelamin (L = laki-laki / P = perempuan): ", (kelaminInput) => {
    const kelaminHuruf = kelaminInput.trim().toLowerCase();

    if (kelaminHuruf === "l") {
      callback("Laki-laki");
    } else if (kelaminHuruf === "p") {
      callback("Perempuan");
    } else {
      console.log("❌ Input tidak valid. Harus 'L' atau 'P'. Coba lagi.");
      inputKelamin(callback); // ulangi hanya bagian kelamin
    }
  });
}
