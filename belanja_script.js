// Deklarasi array untuk menyimpan daftar belanja
let shoppingList = [];

// Fungsi untuk merender daftar belanja ke dalam HTML
function renderList() {
    // Kosongkan innerHTML dari ul#itemsBelanja
    const itemsBelanjaElement = document.getElementById("itemsBelanja");
    itemsBelanjaElement.innerHTML = "";
    
    // Gunakan for loop untuk mengiterasi shoppingList
    for (let i = 0; i < shoppingList.length; i++) {
        // Buat elemen <li> untuk setiap item
        const liElement = document.createElement("li");
        liElement.textContent = shoppingList[i];
        
        // Tambahkan elemen li ke ul
        itemsBelanjaElement.appendChild(liElement);
    }
    
    // Perbarui teks di penjumlahItem
    const jumlahItemElement = document.getElementById("jumlahItem");
    jumlahItemElement.textContent = `Jumlah item: ${shoppingList.length}`;
}

// Fungsi untuk menambah item baru
function tambahItem() {
    // Ambil nilai dari input#newItem
    const newItemInput = document.getElementById("newItem");
    const newItemValue = newItemInput.value.trim();
    
    // Jika nilai tidak kosong, tambahkan ke shoppingList
    if (newItemValue !== "") {
        shoppingList.push(newItemValue);
        
        // Kosongkan kembali nilai input
        newItemInput.value = "";
        
        // Panggil renderList untuk memperbarui tampilan
        renderList();
    }
}

// Fungsi untuk menghapus item terakhir
function hapusItemTerakhir() {
    // Jika shoppingList tidak kosong, hapus item terakhir
    if (shoppingList.length > 0) {
        shoppingList.pop();
        
        // Panggil renderList untuk memperbarui tampilan
        renderList();
    }
}

// Panggil renderList() di awal skrip untuk inisialisasi
renderList();