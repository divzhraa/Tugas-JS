// Dapatkan referensi ke elemen-elemen yang diperlukan
const commentInput = document.getElementById('commentInput');
const submitComment = document.getElementById('submitComment');
const commentList = document.getElementById('commentList');
const errorComment = document.getElementById('errorComment');

// Tambahkan event listener click ke tombol submit
submitComment.addEventListener('click', function() {
    // Ambil nilai dari textarea dan hapus spasi di awal/akhir
    const commentText = commentInput.value.trim();
    
    // Bersihkan pesan kesalahan
    errorComment.textContent = '';
    
    // Validasi komentar
    if (commentText === '' || commentText.length < 5) {
        errorComment.textContent = 'Komentar harus minimal 5 karakter!';
        return; // Hentikan proses jika tidak valid
    }
    
    // Jika valid, buat elemen baru untuk komentar
    const commentItem = document.createElement('div');
    commentItem.className = 'comment-item';
    
    // Buat elemen p untuk teks komentar
    const commentParagraph = document.createElement('p');
    commentParagraph.textContent = commentText;
    
    // Buat tombol hapus
    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-btn';
    deleteButton.textContent = 'Hapus';
    
    // Tambahkan event listener ke tombol hapus
    deleteButton.addEventListener('click', function() {
        commentList.removeChild(commentItem);
    });
    
    // Tambahkan elemen p dan tombol hapus ke commentItem
    commentItem.appendChild(commentParagraph);
    commentItem.appendChild(deleteButton);
    
    // Tambahkan commentItem ke commentList
    commentList.appendChild(commentItem);
    
    // Kosongkan textarea
    commentInput.value = '';
});