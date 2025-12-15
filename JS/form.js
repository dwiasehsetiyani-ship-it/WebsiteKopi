import { formatPesan } from "./utils.js"; 
document.addEventListener("DOMContentLoaded", () => { 
    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => { 
    e.preventDefault(); 

    const nama = document.getElementById("nama").value; 
    const Kategori = document.getElementById("kategori").value; 
    const Pesan = document.getElementById("pesan").value;
    
    const hasil = formatPesan(nama, kategori, pesan); 
    alert(hasil);

 }); 
});