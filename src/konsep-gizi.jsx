import { useState } from "react";

function App() {
  const [detailAktif, setDetailAktif] = useState(null);

  const toggleDetail = (namaItem) => {
    setDetailAktif(detailAktif === namaItem ? null : namaItem);
  };

  return (
    <>
      <main className="pb-5">
        {/* 1. Hero / Pengenalan Konsep Gizi */}
        <div className="container mt-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-2 mb-3">
                Dasar Ilmu Kesehatan
              </span>
              <h1 className="fw-bold display-6 mb-3">Mengenal Konsep Gizi</h1>
              <p className="text-secondary lh-lg mb-0">
                Konsep gizi adalah pemahaman tentang bagaimana nutrisi bekerja
                dalam tubuh manusia dan bagaimana makanan dapat mempengaruhi
                kesehatan. Gizi adalah ilmu yang mempelajari komposisi dan
                fungsi zat-zat gizi dalam makanan serta bagaimana tubuh
                memproses dan menggunakan zat-zat gizi tersebut.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="ratio ratio-16x9">
                  <img
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
                    alt="Makanan Bergizi Seimbang"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Macam-Macam Konsep Gizi (Interaktif) */}
        <div className="container mt-5">
          <div className="card border-0 shadow-sm rounded-4 bg-primary bg-gradient text-white p-4 p-md-5">
            <div className="text-center mb-4">
              <h2 className="fw-bold">Macam-Macam Konsep Gizi</h2>
              <p className="text-white-50 mb-0">
                Klik pada label zat gizi di bawah ini untuk melihat contoh
                sumber makanannya
              </p>
            </div>

            <div className="row g-4">
              {/* Kartu 1: Makronutrien */}
              <div className="col-md-6">
                <div className="card h-100 border-0 rounded-4 text-dark shadow-sm">
                  <div className="card-body p-4">
                    <span className="badge bg-primary mb-2">
                      1. Makronutrien
                    </span>
                    <p className="card-text mb-3">
                      Zat gizi yang dibutuhkan tubuh dalam jumlah besar sebagai
                      sumber energi utama, meliputi:
                    </p>
                    <div className="d-flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => toggleDetail("karbohidrat")}
                        className={`btn btn-sm rounded-pill ${
                          detailAktif === "karbohidrat"
                            ? "btn-primary"
                            : "btn-outline-primary"
                        }`}
                      >
                        Karbohidrat
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleDetail("protein")}
                        className={`btn btn-sm rounded-pill ${
                          detailAktif === "protein"
                            ? "btn-primary"
                            : "btn-outline-primary"
                        }`}
                      >
                        Protein
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleDetail("lemak")}
                        className={`btn btn-sm rounded-pill ${
                          detailAktif === "lemak"
                            ? "btn-primary"
                            : "btn-outline-primary"
                        }`}
                      >
                        Lemak
                      </button>
                    </div>

                    {/* Kotak Detail Makronutrien */}
                    {detailAktif === "karbohidrat" && (
                      <div className="alert alert-primary mt-3 mb-0 py-2 small rounded-3">
                        <strong>Contoh Karbohidrat:</strong> Nasi, roti, pasta,
                        kentang, dan buah-buahan.
                      </div>
                    )}
                    {detailAktif === "protein" && (
                      <div className="alert alert-primary mt-3 mb-0 py-2 small rounded-3">
                        <strong>Contoh Protein:</strong> Daging, ikan, telur,
                        kacang-kacangan, dan biji-bijian.
                      </div>
                    )}
                    {detailAktif === "lemak" && (
                      <div className="alert alert-primary mt-3 mb-0 py-2 small rounded-3">
                        <strong>Contoh Lemak:</strong> Mentega, minyak goreng,
                        kacang, dan alpukat.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Kartu 2: Mikronutrien */}
              <div className="col-md-6">
                <div className="card h-100 border-0 rounded-4 text-dark shadow-sm">
                  <div className="card-body p-4">
                    <span className="badge bg-success mb-2">
                      2. Mikronutrien
                    </span>
                    <p className="card-text mb-3">
                      Zat gizi yang dibutuhkan dalam jumlah kecil untuk mengatur
                      metabolisme dan kekebalan tubuh, meliputi:
                    </p>
                    <div className="d-flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => toggleDetail("vitamin")}
                        className={`btn btn-sm rounded-pill ${
                          detailAktif === "vitamin"
                            ? "btn-success"
                            : "btn-outline-success"
                        }`}
                      >
                        Vitamin
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleDetail("mineral")}
                        className={`btn btn-sm rounded-pill ${
                          detailAktif === "mineral"
                            ? "btn-success"
                            : "btn-outline-success"
                        }`}
                      >
                        Mineral
                      </button>
                    </div>

                    {/* Kotak Detail Mikronutrien */}
                    {detailAktif === "vitamin" && (
                      <div className="alert alert-success mt-3 mb-0 py-2 small rounded-3">
                        <strong>Contoh Vitamin:</strong> Sayuran hijau,
                        buah-buahan, dan suplemen vitamin.
                      </div>
                    )}
                    {detailAktif === "mineral" && (
                      <div className="alert alert-success mt-3 mb-0 py-2 small rounded-3">
                        <strong>Contoh Mineral:</strong> Susu, ikan, kacang, dan
                        sayuran.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Kartu 3: Cairan dan Serat */}
              <div className="col-12">
                <div className="card border-0 rounded-4 text-dark shadow-sm">
                  <div className="card-body p-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div>
                      <span className="badge bg-info text-dark mb-2">
                        3. Cairan dan Serat
                      </span>
                      <p className="mb-0">
                        Zat gizi yang tidak memberikan energi tetapi sangat
                        penting untuk melancarkan pencernaan dan menjaga fungsi
                        tubuh, seperti <strong>air putih</strong>, sayuran,
                        buah, dan <strong>biji-bijian</strong>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Pilar Gizi Seimbang Menurut Kemenkes RI */}
        <div className="container mt-5">
          <div className="text-center mb-4">
            <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2 mb-2">
              Pedoman Nasional
            </span>
            <h2 className="fw-bold">4 Pilar Gizi Seimbang (Kemenkes RI)</h2>
            <p className="text-muted">
              Prinsip utama untuk menyeimbangkan zat gizi yang masuk dan keluar
              dari tubuh
            </p>
          </div>

          <div className="row g-4">
            {/* Pilar 1 */}
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="ratio ratio-4x3">
                  <img
                    src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
                    alt="Aneka Ragam Pangan"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <div className="card-body p-3">
                  <h3 className="h6 fw-bold text-primary">
                    1. Aneka Ragam Pangan
                  </h3>
                  <p className="text-muted small mb-0">
                    Mengonsumsi berbagai jenis makanan karena tidak ada satu
                    jenis makanan pun yang mengandung semua zat gizi lengkap.
                  </p>
                </div>
              </div>
            </div>

            {/* Pilar 2 */}
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="ratio ratio-4x3">
                  <img
                    src="https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&w=600&q=80"
                    alt="Perilaku Hidup Bersih"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <div className="card-body p-3">
                  <h3 className="h6 fw-bold text-success">
                    2. Perilaku Hidup Bersih
                  </h3>
                  <p className="text-muted small mb-0">
                    Membiasakan perilaku hidup bersih dan sehat, seperti mencuci
                    tangan pakai sabun dengan air mengalir sebelum makan.
                  </p>
                </div>
              </div>
            </div>

            {/* Pilar 3 */}
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="ratio ratio-4x3">
                  <img
                    src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80"
                    alt="Aktivitas Fisik Rutin"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <div className="card-body p-3">
                  <h3 className="h6 fw-bold text-warning">
                    3. Aktivitas Fisik Rutin
                  </h3>
                  <p className="text-muted small mb-0">
                    Melakukan aktivitas fisik atau olahraga secara teratur
                    minimal 30 menit per hari untuk menjaga kebugaran tubuh.
                  </p>
                </div>
              </div>
            </div>

            {/* Pilar 4 */}
            <div className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="ratio ratio-4x3">
                  <img
                    src="https://images.unsplash.com/photo-1522844990619-4951c40f7eda?auto=format&fit=crop&w=600&q=80"
                    alt="Pantau Berat Badan"
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>
                <div className="card-body p-3">
                  <h3 className="h6 fw-bold text-info">
                    4. Pantau Berat Badan
                  </h3>
                  <p className="text-muted small mb-0">
                    Memantau berat badan secara teratur untuk mempertahankan
                    berat badan normal dan mencegah risiko penyakit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Referensi */}
        <div className="container mt-5">
          <div className="card bg-light border-0 rounded-4 p-3 p-md-4">
            <h3 className="h6 fw-bold text-secondary mb-2">Referensi:</h3>
            <ul className="list-unstyled text-muted small mb-0">
              <li className="mb-1">
                • Kementerian Kesehatan RI. (2014).{" "}
                <em>
                  Permenkes RI No. 41 Tahun 2014 tentang Pedoman Gizi Seimbang
                </em>
                .
              </li>
              <li>
                • World Health Organization (WHO). (2020).{" "}
                <em>Healthy Diet Fact Sheet</em>.
              </li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
