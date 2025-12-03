function cekNilai() {
    // Ambil nilai dari input dan konversi ke Number
    const nilaiInput = document.getElementById("nilaiSiswa").value;
    const nilai = Number(nilaiInput);
    
    // Ambil elemen untuk menampilkan hasil
    const hasilElement = document.getElementById("hasilGrade");
    
    // Validasi input dan tentukan grade
    if (isNaN(nilai) || nilaiInput.trim() === "") {
        hasilElement.textContent = "Nilai tidak valid.";
    } else if (nilai >= 90 && nilai <= 100) {
        hasilElement.textContent = "A (Sangat Baik)";
    } else if (nilai >= 80 && nilai <= 89) {
        hasilElement.textContent = "B (Baik)";
    } else if (nilai >= 70 && nilai <= 79) {
        hasilElement.textContent = "C (Cukup)";
    } else if (nilai >= 60 && nilai <= 69) {
        hasilElement.textContent = "D (Kurang)";
    } else if (nilai >= 0 && nilai <= 59) {
        hasilElement.textContent = "E (Gagal)";
    } else {
        hasilElement.textContent = "Nilai tidak valid.";
    }
}