/* ============================
   DROPDOWN MENU KOLEKSI
=============================== */
document.addEventListener("DOMContentLoaded", function () {
    const koleksiBtn = document.getElementById("koleksiBtn");
    const submenu = document.getElementById("submenuKoleksi");

    if (koleksiBtn) {
        koleksiBtn.addEventListener("click", function (e) {
            e.preventDefault();
            submenu.classList.toggle("show");
        });
    }
});

/* ============================
   DATA BUKU UNTUK SEARCH
=============================== */

const daftarBuku = [
    // FIKSI (9)
    { judul: "laskar pelangi", penulis: "andrea hirata", halaman: "fiksi.html#laskar_pelangi" },
    { judul: "laut bercerita", penulis: "leila s. chudori", halaman: "fiksi.html#laut_bercerita" },
    { judul: "tenggelamnya kapal v.d.w", penulis: "hamka", halaman: "fiksi.html#tenggelamnya_kapal_vdw" },
    { judul: "cantik itu luka", penulis: "eka kurniawan", halaman: "fiksi.html#cantik_itu_luka" },
    { judul: "gadis pantai", penulis: "pramoedya ananta toer", halaman: "fiksi.html#gadis_pantai" },
    { judul: "ronggeng dukuh paruk", penulis: "ahmad tohari", halaman: "fiksi.html#ronggeng_dukuh_paruk" },
    { judul: "hujan", penulis: "tere liye", halaman: "fiksi.html#hujan" },
    { judul: "namaku alam", penulis: "leila s. chudori", halaman: "fiksi.html#namaku_alam" },
    { judul: "perahu kertas", penulis: "dee lestari", halaman: "fiksi.html#perahu_kertas" },

    // NONFIKSI (9)
    { judul: "filosofi teras", penulis: "henry manampiring", halaman: "nonfiksi.html#filosofi_teras" },
    { judul: "sebuah seni untuk bersikap bodo amat", penulis: "mark manson", halaman: "nonfiksi.html#sebuah_seni_untuk_bersikap_bodo_amat" },
    { judul: "sejarah dunia abad pertengahan", penulis: "h. r. loyn", halaman: "nonfiksi.html#sejarah_dunia_abad_pertengahan" },
    { judul: "tjokroaminoto : sebuah biografi", penulis: "ali said", halaman: "nonfiksi.html#tjokroaminoto_sebuah_biografi" },
    { judul: "dari penjara ke penjara", penulis: "tan malaka", halaman: "nonfiksi.html#dari_penjara_ke_penjara" },
    { judul: "lima cerita", penulis: "pramoedya ananta toer", halaman: "nonfiksi.html#lima_cerita" },
    { judul: "segala-galanya ambyar", penulis: "mark manson", halaman: "nonfiksi.html#segala_galanya_ambyar" },
    { judul: "a journey through time", penulis: "stephen hawking", halaman: "nonfiksi.html#a_journey_through_time" },
    { judul: "what's so wrong about your life", penulis: "alex paradis", halaman: "nonfiksi.html#whats_so_wrong_about_your_life" }
];

/* ============================
   FITUR SEARCH (HALAMAN BERANDA)
=============================== */

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

if (searchBtn) {
    searchBtn.addEventListener("click", function () {
        const keyword = searchInput.value.trim().toLowerCase();
        if (keyword === "") return;

        // cari buku berdasarkan judul atau penulis
        const hasil = daftarBuku.find(
            buku =>
                buku.judul.includes(keyword) ||
                buku.penulis.includes(keyword)
        );

        if (hasil) {
            window.location.href = hasil.halaman; // pindah + scroll otomatis
        } else {
            alert("Buku tidak ditemukan.");
        }
    });
}

/* ============================
   ENTER untuk search
=============================== */
if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            searchBtn.click();
        }
    });
}