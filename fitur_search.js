function fiturSearch() {
  rl.question("\nCari data berdasarkan nama (ketik nama / tekan Enter untuk keluar): ", (cari) => {
    if (cari.trim() === "") {
      console.log("\nTerima kasih telah menggunakan aplikasi ini ❤");
      rl.close();
    } else {
      const hasilCari = dataOrang.filter((d) =>
        d.nama.toLowerCase().includes(cari.toLowerCase())
      );

      if (hasilCari.length > 0) {
        console.log(\n🔎 Hasil pencarian untuk '${cari}':);
        hasilCari.forEach((d, i) => {
          console.log(\n${i + 1}. ${d.nama});
          console.log(`   Umur   : ${d.umur} tahun`);
          console.log(`   Gender : ${d.jenisKelamin}`);
          console.log(`   Tinggi : ${d.tinggi} cm`);
          console.log(`   Berat  : ${d.berat} kg`);
          console.log(`   BMI    : ${d.bmi}`);
          console.log(`   Status : ${d.kategori}`);
        });
      } else {
        console.log(❌ Tidak ditemukan data dengan nama '${cari}'.);
      }

      fiturSearch(); // ulangi pencarian
    }
  });
}

// Jalankan program
mulaiInput();
