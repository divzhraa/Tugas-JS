// Deklarasi variabel
let myName = "Diva Arifatus Azzahra";
const myAge = 17; // input umur

// Menampilkan nilai di console
console.log(myName);
console.log(myAge);

// Mengubah teks h1
document.getElementById("nama-saya").innerHTML = "Halo, Saya " + myName;

// Menampilkan deskripsi di paragraf
document.getElementById("info-diri").innerHTML = "Saya berusia " + myAge + " tahun dan suka belajar pemrograman.";

// Fungsi untuk menampilkan alert
function showAlert() {
    alert("Anda telah mengklik tombol!");
}