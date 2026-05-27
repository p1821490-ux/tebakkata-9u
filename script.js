// Ambil elemen HTML
const kotakElemen = document.querySelectorAll('.kotak');
const statusTeks = document.getElementById('status');
const teksPemain = document.getElementById('pemain');
const tombolUlang = document.getElementById('tombolUlang');

// Variabel permainan
let papanPermainan = ['', '', '', '', '', '', '', '', ''];
let giliranX = true; // Pemain X mulai duluan
let permainanBerakhir = false;

// Semua kemungkinan garis menang
const garisKemenangan = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Baris
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Kolom
    [0, 4, 8], [2, 4, 6]             // Diagonal
];

// Tambah event klik ke setiap kotak
kotakElemen.forEach(kotak => {
    kotak.addEventListener('click', klikKotak);
});

// Event tombol ulang main
tombolUlang.addEventListener('click', ulangPermainan);

// Fungsi saat kotak diklik
function klikKotak(e) {
    const kotak = e.target;
    const index = parseInt(kotak.dataset.index);

    // Cegah klik kalau sudah isi atau permainan selesai
    if (papanPermainan[index] !== '' || permainanBerakhir) return;

    // Isi nilai X atau O
    const simbol = giliranX ? 'X' : 'O';
    papanPermainan[index] = simbol;
    kotak.textContent = simbol;
    kotak.classList.add(simbol.toLowerCase());

    // Cek apakah ada pemenang
    if (cekMenang()) {
        statusTeks.innerHTML = `Pemain <span style="color:#2ecc71">${simbol}</span> MENANG! 🎉`;
        permainanBerakhir = true;
        return;
    }

    // Cek apakah seri (penuh semua)
    if (cekSeri()) {
        statusTeks.textContent = "Permainan SERI! 🤝";
        permainanBerakhir = true;
        return;
    }

    // Ganti giliran pemain
    giliranX = !giliranX;
    teksPemain.textContent = giliranX ? 'X' : 'O';
    teksPemain.style.color = giliranX ? '#00f5d4' : '#f9ed69';
}

// Fungsi cek kemenangan
function cekMenang() {
    for (let pola of garisKemenangan) {
        const [a, b, c] = pola;
        if (papanPermainan[a] && papanPermainan[a] === papanPermainan[b] && papanPermainan[a] === papanPermainan[c]) {
            // Tandai kotak yang menang
            kotakElemen[a].classList.add('menang');
            kotakElemen[b].classList.add('menang');
            kotakElemen[c].classList.add('menang');
            return true;
        }
    }
    return false;
}

// Fungsi cek seri
function cekSeri() {
    return papanPermainan.every(kotak => kotak !== '');
}

// Fungsi ulang permainan
function ulangPermainan() {
    papanPermainan = ['', '', '', '', '', '', '', '', ''];
    giliranX = true;
    permainanBerakhir = false;
    
    // Reset tampilan kotak
    kotakElemen.forEach(kotak => {
        kotak.textContent = '';
        kotak.classList.remove('x', 'o', 'menang');
    });

    // Reset status
    statusTeks.innerHTML = 'Giliran Pemain: <span id="pemain">X</span>';
    // Ambil ulang elemen pemain karena dihapus saat innerHTML diubah
    teksPemain.textContent = 'X';
    teksPemain.style.color = '#f9ed69';
}
