import { useState } from "react";

function App() {
  const [filterKategori, setFilterKategori] = useState("semua");

  const daftarPenyakit = [
    {
      nama: "Stunting (Gizi Kronis)",
      kategori: "kekurangan",
      labelKategori: "Kekurangan Gizi",
      badgeColor: "bg-warning text-dark",
      borderColor: "border-warning",
      deskripsi:
        "Kondisi gagal tumbuh pada anak balita akibat kekurangan gizi kronis dan infeksi berulang terutama pada 1.000 Hari Pertama Kehidupan (HPK).",
      penyebab:
        "Asupan protein hewani dan mikronutrien yang rendah jangka panjang, sanitasi buruk, serta infeksi berulang.",
      pencegahan:
        "Pemenuhan gizi ibu hamil, ASI eksklusif 6 bulan, MPASI kaya protein hewani, serta pemantauan rutin di Posyandu.",
    },
    {
      nama: "Anemia Defisiensi Besi",
      kategori: "kekurangan",
      labelKategori: "Kekurangan Gizi",
      badgeColor: "bg-warning text-dark",
      borderColor: "border-primary",
      deskripsi:
        "Kondisi ketika tubuh kekurangan sel darah merah sehat akibat rendahnya kadar zat besi untuk membentuk hemoglobin.",
      penyebab:
        "Kurang mengonsumsi makanan sumber zat besi, kehilangan darah (seperti menstruasi berat), atau gangguan penyerapan zat besi.",
      pencegahan:
        "Konsumsi daging merah, hati ayam, sayuran hijau, kacang-kacangan, dibarengi vitamin C untuk membantu penyerapan besi, serta Tablet Tambah Darah (TTD) bagi remaja putri.",
    },
    {
      nama: "Gangguan Akibat Kekurangan Yodium (GAKY)",
      kategori: "kekurangan",
      labelKategori: "Kekurangan Gizi",
      badgeColor: "bg-warning text-dark",
      borderColor: "border-warning",
      deskripsi:
        "Gangguan metabolisme akibat tubuh kekurangan yodium sehingga kelenjar tiroid membesar (gondok) dan produksi hormon tiroid terganggu.",
      penyebab:
        "Rendahnya kandungan yodium dalam makanan dan air minum sehari-hari.",
      pencegahan:
        "Gunakan garam beryodium berstandar SNI dalam masakan sehari-hari serta konsumsi ikan laut dan rumput laut.",
    },
    {
      nama: "Obesitas (Kegemukan Berlebih)",
      kategori: "kelebihan",
      labelKategori: "Kelebihan Gizi",
      badgeColor: "bg-danger",
      borderColor: "border-danger",
      deskripsi:
        "Penumpukan lemak tubuh secara berlebihan akibat ketidakseimbangan antara energi yang masuk dan energi yang dikeluarkan dalam waktu lama.",
      penyebab:
        "Pola makan tinggi gula, garam, dan lemak (GGL), konsumsi minuman manis berlebih, serta kurang aktivitas fisik.",
      pencegahan:
        "Terapkan pola makan Isi Piringku, batasi gula maksimal 4 sdm/hari, dan lakukan aktivitas fisik minimal 30 menit setiap hari.",
    },
    {
      nama: "Diabetes Melitus Tipe 2",
      kategori: "kelebihan",
      labelKategori: "Kelebihan Gizi",
      badgeColor: "bg-danger",
      borderColor: "border-danger",
      deskripsi:
        "Penyakit metabolik kronis yang ditandai dengan tingginya kadar glukosa (gula) darah akibat tubuh tidak efektif menggunakan insulin.",
      penyebab:
        "Obesitas sentral, konsumsi karbohidrat sederhana dan gula berlebih, gaya hidup sedentari, serta faktor genetik.",
      pencegahan:
        "Pilih karbohidrat kompleks tinggi serat (nasi merah, oat, umbi-umbian), jaga berat badan ideal, dan cek gula darah secara berkala.",
    },
    {
      nama: "Hipertensi (Tekanan Darah Tinggi)",
      kategori: "kelebihan",
      labelKategori: "Kelebihan Gizi",
      badgeColor: "bg-danger",
      borderColor: "border-danger",
      deskripsi:
        "Peningkatan tekanan darah secara kronis (≥140/90 mmHg) yang meningkatkan risiko penyakit jantung koroner dan stroke.",
      penyebab:
        "Asupan natrium (garam) berlebih, makanan olahan/cepat saji, kurang kalium (sayur & buah), serta obesitas.",
      pencegahan:
        "Batasi konsumsi garam maksimal 1 sendok teh (5 gram) per hari, perbanyak sayur dan buah tinggi kalium, serta hindari rokok dan alkohol.",
    },
  ];

  const penyakitTampil =
    filterKategori === "semua"
      ? daftarPenyakit
      : daftarPenyakit.filter((item) => item.kategori === filterKategori);

  return (
    <main className="pb-5">
      {/* 1. Header Section */}
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <span className="badge bg-danger-subtle text-danger border border-danger-subtle rounded-pill px-3 py-2 mb-2">
              Edukasi Kesehatan & Pencegahan
            </span>
            <h1 className="fw-bold display-6">Penyakit Terkait Gizi</h1>
            <p className="text-muted mt-2">
              Informasi mengenai gangguan kesehatan yang dapat muncul akibat
              kekurangan maupun kelebihan zat gizi, beserta langkah
              pencegahannya.
            </p>

            {/* Tombol Filter Kategori */}
            <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
              <button
                type="button"
                onClick={() => setFilterKategori("semua")}
                className={`btn btn-sm rounded-pill px-4 ${
                  filterKategori === "semua"
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
              >
                Semua ({daftarPenyakit.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterKategori("kekurangan")}
                className={`btn btn-sm rounded-pill px-4 ${
                  filterKategori === "kekurangan"
                    ? "btn-warning text-dark"
                    : "btn-outline-warning text-dark"
                }`}
              >
                Akibat Kekurangan Gizi
              </button>
              <button
                type="button"
                onClick={() => setFilterKategori("kelebihan")}
                className={`btn btn-sm rounded-pill px-4 ${
                  filterKategori === "kelebihan"
                    ? "btn-danger"
                    : "btn-outline-danger"
                }`}
              >
                Akibat Kelebihan Gizi
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Daftar Kartu Penyakit */}
      <div className="container mt-4">
        <div className="row g-4">
          {penyakitTampil.map((item, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div
                className={`card h-100 border-0 shadow-sm rounded-4 border-top border-4 ${item.borderColor}`}
              >
                <div className="card-body p-4 d-flex flex-column justify-content-between">
                  <div>
                    <span className={`badge ${item.badgeColor} mb-2`}>
                      {item.labelKategori}
                    </span>
                    <h2 className="h5 fw-bold mb-2">{item.nama}</h2>
                    <p className="text-secondary small mb-3">
                      {item.deskripsi}
                    </p>

                    <div className="bg-light rounded-3 p-3 mb-3">
                      <div className="small fw-bold text-dark mb-1">
                        Penyebab Utama:
                      </div>
                      <p className="small text-muted mb-0">{item.penyebab}</p>
                    </div>
                  </div>

                  <div className="bg-success-subtle rounded-3 p-3">
                    <div className="small fw-bold text-success mb-1">
                      Tips Pencegahan:
                    </div>
                    <p className="small text-dark mb-0">{item.pencegahan}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Banner Tips Pencegahan Umum (Batas GGL Kemenkes RI) */}
      <div className="container mt-5">
        <div className="card border-0 bg-primary bg-gradient text-white rounded-4 shadow-sm p-4 p-md-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-5">
              <span className="badge bg-white text-primary rounded-pill px-3 py-2 mb-2">
                Anjuran Kemenkes RI
              </span>
              <h2 className="h4 fw-bold mb-2">
                Batasi Gula, Garam, dan Lemak (G4-G1-L5)
              </h2>
              <p className="text-white-50 small mb-0">
                Mengontrol batas harian GGL efektif menurunkan risiko obesitas,
                diabetes melitus, dan hipertensi sejak dini.
              </p>
            </div>
            <div className="col-lg-7">
              <div className="row g-3 text-center text-dark">
                <div className="col-4">
                  <div className="bg-white rounded-4 p-3 h-100 shadow-sm">
                    <div className="fw-bold text-primary fs-5">G4</div>
                    <div className="fw-bold small">Gula</div>
                    <div className="text-muted small">
                      Maks. 4 sdm (50 gram) / hari
                    </div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="bg-white rounded-4 p-3 h-100 shadow-sm">
                    <div className="fw-bold text-warning-emphasis fs-5">G1</div>
                    <div className="fw-bold small">Garam</div>
                    <div className="text-muted small">
                      Maks. 1 sdt (5 gram) / hari
                    </div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="bg-white rounded-4 p-3 h-100 shadow-sm">
                    <div className="fw-bold text-danger fs-5">L5</div>
                    <div className="fw-bold small">Lemak</div>
                    <div className="text-muted small">
                      Maks. 5 sdm (67 gram) / hari
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Referensi */}
      <div className="container mt-4">
        <div className="card bg-light border-0 rounded-4 p-3 p-md-4">
          <h3 className="h6 fw-bold text-secondary mb-2">Referensi:</h3>
          <ul className="list-unstyled text-muted small mb-0">
            <li className="mb-1">
              • Kementerian Kesehatan RI. (2013).{" "}
              <em>
                Permenkes RI No. 30 Tahun 2013 tentang Pencantuman Informasi
                Kandungan Gula, Garam, dan Lemak serta Pesan Kesehatan untuk
                Pangan Olahan dan Pangan Siap Saji
              </em>
              .
            </li>
            <li className="mb-1">
              • Kementerian Kesehatan RI. (2014).{" "}
              <em>
                Permenkes RI No. 41 Tahun 2014 tentang Pedoman Gizi Seimbang
              </em>
              .
            </li>
            <li className="mb-1">
              • Kementerian Kesehatan RI. (2022).{" "}
              <em>
                Buku Saku Hasil Survei Status Gizi Indonesia (SSGI) & Pencegahan
                Stunting
              </em>
              .
            </li>
            <li>
              • World Health Organization (WHO). (2024).{" "}
              <em>Malnutrition Fact Sheet & Noncommunicable Diseases</em>.
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}

export default App;
