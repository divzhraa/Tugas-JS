// Fungsi untuk operasi penjumlahan
function tambah() {
    hitung('+');
}

// Fungsi untuk operasi pengurangan
function kurang() {
    hitung('-');
}

// Fungsi untuk operasi perkalian
function kali() {
    hitung('*');
}

// Fungsi untuk operasi pembagian
function bagi() {
    hitung('/');
}

// Fungsi umum untuk menghitung dan menampilkan hasil
function hitung(operator) {
    // Ambil elemen input dan hasil
    const angka1Element = document.getElementById("angka1");
    const angka2Element = document.getElementById("angka2");
    const hasilElement = document.getElementById("hasilKalkulasi");
    
    // Ambil nilai dari input dan konversi ke Number
    const angka1 = Number(angka1Element.value);
    const angka2 = Number(angka2Element.value);
    
    // Validasi input
    if (isNaN(angka1) || isNaN(angka2) || 
        angka1Element.value.trim() === "" || 
        angka2Element.value.trim() === "") {
        hasilElement.textContent = "Error: Masukkan angka yang valid!";
        return;
    }
    
    // Variabel untuk menyimpan hasil
    let hasil;
    
    // Lakukan operasi sesuai operator
    switch (operator) {
        case '+':
            hasil = angka1 + angka2;
            break;
        case '-':
            hasil = angka1 - angka2;
            break;
        case '*':
            hasil = angka1 * angka2;
            break;
        case '/':
            // Cek pembagian dengan nol
            if (angka2 === 0) {
                hasilElement.textContent = "Error: Tidak bisa membagi dengan nol!";
                return;
            }
            hasil = angka1 / angka2;
            break;
        default:
            hasilElement.textContent = "Error: Operator tidak valid!";
            return;
    }
    
    // Tampilkan hasil dengan format yang rapi
    hasilElement.textContent = `Hasil : ${angka1} ${operator} ${angka2} = ${hasil}`;
}