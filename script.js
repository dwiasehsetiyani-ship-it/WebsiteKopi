// Memberi tahu mahasiswa bahwa script berhasil di-load 
alert('Selamat datang di Website Profil UMKM Anda!'); 
// Menampilkan informasi variabel di console 
const namaUMKM = 'Kopi Nusantara'; 
console.log('Nama UMKM:', namaUMKM); 
// Demonstrasi variabel dan operator 
let produk = 3; 
console.log('Jumlah produk saat ini:', produk); 
produk += 2; 
console.log('Setelah penambahan:', produk);

document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("formKontak");
  const errorMsg = document.getElementById("errorMsg");

  form.addEventListener("submit", function(e) {
    e.preventDefault(); // cegah reload

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const nohp = document.getElementById("nohp").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    // Validasi isi form
    if (nama === "" || email === "" || nohp === "" || pesan === "") {
      errorMsg.textContent = "⚠️ Semua field harus diisi!";
      return;
    }

    // Validasi nomor HP hanya angka
    if (!/^[0-9]+$/.test(nohp)) {
      errorMsg.textContent = "⚠️ Nomor HP hanya boleh berisi angka!";
      return;
    }

    // Jika validasi berhasil
    errorMsg.textContent = "";
    alert("Pesan berhasil dikirim!");
    form.reset();
  });

  // Tombol Clear Data
  document.getElementById("clearBtn").addEventListener("click", function() {
    errorMsg.textContent = "";
  });
});

document.addEventListener("DOMContentLoaded", function () { 
  const produkInput = document.getElementById("produkInput"); 
  const tambahBtn = document.getElementById("tambahBtn"); 
  const daftarProduk = document.getElementById("daftarProduk"); 
  const previewProduk = document.getElementById("previewProduk"); 
  const temaSelect = document.getElementById("temaSelect"); 
 
  // Event 1: Tambah Produk ke daftar (click) 
  tambahBtn.addEventListener("click", function (e) { 
    e.preventDefault(); 
 
    const namaProduk = produkInput.value.trim(); 
    if (namaProduk !== "") { 
      const li = document.createElement("li"); 
      li.textContent = namaProduk; 
 
      // Tambahkan Event Hover (mouseover & mouseout) 
      li.addEventListener("mouseover", () => 
li.style.backgroundColor = "#e0e0e0"); 
      li.addEventListener("mouseout", () => li.style.backgroundColor 
= ""); 
 
      // Tambahkan Event Hapus (dblclick) 
      li.addEventListener("dblclick", () => { 
        if (confirm("Yakin ingin menghapus produk ini?")) { 
          li.remove(); 
        } 
      }); 
 
      daftarProduk.appendChild(li); 
      produkInput.value = ""; 
      previewProduk.textContent = ""; 
    } 
  }); 
 
  // Event 2: Preview input secara langsung (keyup) 
  produkInput.addEventListener("keyup", function () { 
    previewProduk.textContent = produkInput.value; 
  }); 
 
  // Event 3: Ubah tema background (change) 
  temaSelect.addEventListener("change", function () { 
    document.body.style.backgroundColor = temaSelect.value; 
  }); 
});

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("formKontak");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let valid = true;

    // Reset pesan global
    document.getElementById("errorMsg").textContent = "";
    document.getElementById("successMsg").textContent = "";

    // ====== Nama ======
    const nama = document.getElementById("nama");
    const errorNama = document.getElementById("errorNama");

    if (nama.value.trim() === "") {
      errorNama.textContent = "Nama wajib diisi.";
      valid = false;
    } else {
      errorNama.textContent = "";
    }

    // ====== Email ======
    const email = document.getElementById("email");
    const errorEmail = document.getElementById("errorEmail");
    const pattern = /^[^ ]+@gmail\.com$/i;

    if (!pattern.test(email.value.trim())) {
      errorEmail.textContent = "Email harus menggunakan @gmail.com yang valid.";
      valid = false;
    } else {
      errorEmail.textContent = "";
    }

    // ====== Nomor HP ======
    const nohp = document.getElementById("nohp");
    const errorNomorHP = document.getElementById("errorNomorHP");

    if (!/^[0-9]+$/.test(nohp.value.trim())) {
      errorNomorHP.textContent = "Nomor HP hanya boleh angka.";
      valid = false;
    } else if (nohp.value.trim().length < 10) {
      errorNomorHP.textContent = "Nomor HP minimal 10 digit.";
      valid = false;
    } else {
      errorNomorHP.textContent = "";
    }

    // ====== Kategori ======
    const kategori = document.getElementById("kategori");
    const errorKategori = document.getElementById("errorKategori");

    if (kategori.value === "") {
      errorKategori.textContent = "Pilih salah satu kategori.";
      valid = false;
    } else {
      errorKategori.textContent = "";
    }

    // ====== Tanggal ======
    const tanggal = document.getElementById("tanggal");
    const errorTanggal = document.getElementById("errorTanggalPengiriman");

    if (tanggal.value === "") {
      errorTanggal.textContent = "Tanggal wajib diisi.";
      valid = false;
    } else {
      errorTanggal.textContent = "";
    }

    // ====== Jenis Kelamin ======
    const jk = document.getElementById("jk");
    const errorJK = document.getElementById("errorJenisKelamin");

    if (jk.value === "") {
      errorJK.textContent = "Pilih jenis kelamin.";
      valid = false;
    } else {
      errorJK.textContent = "";
    }

    // ====== File ======
    const file = document.getElementById("file");
    const errorFile = document.getElementById("errorPilihFile");

    if (file.files.length === 0) {
      errorFile.textContent = "Silakan pilih file.";
      valid = false;
    } else {
      errorFile.textContent = "";
    }

    // ====== Pesan ======
    const pesan = document.getElementById("pesan");
    const errorPesan = document.getElementById("errorPesan");

    if (pesan.value.trim().length < 10) {
      errorPesan.textContent = "Pesan minimal 10 karakter.";
      valid = false;
    } else {
      errorPesan.textContent = "";
    }

    // Jika gagal
    if (!valid) {
      document.getElementById("errorMsg").textContent =
        "❗ Periksa kembali data Anda.";
      return;
    }

    // Jika berhasil
    document.getElementById("successMsg").textContent =
      "✔ Pesan berhasil dikirim!";
    form.reset();
  });

});


document.getElementById("nama").addEventListener("blur", function () { 
  const errorNama = document.getElementById("errorNama"); 
  if (this.value.trim() === "") { 
    errorNama.textContent = "Nama wajib diisi."; 
  } else { 
    errorNama.textContent = ""; 
  } 
}); 
 
document.getElementById("pesan").addEventListener("input", function () { 
  const errorPesan = document.getElementById("errorPesan"); 
  if (this.value.trim().length < 10) { 
    errorPesan.textContent = "Pesan minimal 10 karakter."; 
  } else { 
    errorPesan.textContent = ""; 
  } 
}); 
 
  
document.getElementById("langganan").addEventListener("change", function () 
{ 
  if (this.checked) { 
    alert("Terima kasih telah berlangganan newsletter!"); 
  } 
});