function App() {
  const daftarMitosFakta = [
    {
      mitos: "Makanan berlemak selalu buruk untuk kesehatan dan bikin gemuk.",
      fakta:
        "Lemak sehat (lemak tak jenuh) pada alpukat, kacang-kacangan, minyak zaitun, dan ikan laut justru penting untuk fungsi otak, penyerapan vitamin (A, D, E, K), dan kesehatan jantung.",
      sumber: "WHO Healthy Diet Fact Sheet (2020)",
    },
    {
      mitos:
        "Makan nasi atau karbohidrat di malam hari otomatis menaikkan berat badan.",
      fakta:
        "Kenaikan berat badan dipicu oleh surplus kalori harian (total kalori masuk lebih besar dari yang dibakar), bukan karena jam makannya. Pilih karbohidrat kompleks dan atur porsinya.",
      sumber: "Permenkes RI No. 41 Tahun 2014 tentang Pedoman Gizi Seimbang",
    },
    {
      mitos:
        "Gula merah atau madu jauh lebih aman dikonsumsi bebas oleh penderita diabetes dibanding gula pasir.",
      fakta:
        "Gula merah, madu, dan gula pasir sama-sama mengandung glukosa dan kalori yang dapat menaikkan kadar gula darah. Konsumsinya tetap harus dibatasi sesuai kebutuhan harian.",
      sumber:
        "Kemenkes RI & WHO Guideline: Sugars Intake for Adults and Children",
    },
    {
      mitos:
        "Minum vitamin C dosis sangat tinggi (1000 mg ke atas) setiap hari pasti membuat tubuh kebal penyakit.",
      fakta:
        "Vitamin C larut dalam air; kelebihan yang tidak terserap tubuh akan dibuang melalui urine. Konsumsi berlebihan jangka panjang justru berisiko memicu iritasi lambung dan batu ginjal.",
      sumber:
        "Permenkes RI No. 28 Tahun 2019 tentang Angka Kecukupan Gizi (AKG)",
    },
    {
      mitos:
        "Minum suplemen multivitamin sudah cukup menggantikan sayur dan buah.",
      fakta:
        "Suplemen hanya pelengkap, bukan pengganti makanan utuh. Sayur dan buah mengandung serat pangan, air, serta ribuan senyawa fitonutrien alami yang tidak ada di dalam pil suplemen.",
      sumber: "Kemenkes RI - Isi Piringku & Pedoman Gizi Seimbang",
    },
    {
      mitos: "Minum air dingin setelah makan membekukan lemak di dalam perut.",
      fakta:
        "Tubuh manusia memiliki sistem termoregulasi yang otomatis menyesuaikan suhu cairan yang masuk dengan suhu tubuh (±37°C). Air dingin tidak membekukan lemak maupun menghambat pencernaan.",
      sumber: "Kemenkes RI - Edukasi Kesehatan & Fisiologi Pencernaan",
    },
  ];

  return (
    <>
      <main className="pb-5">
        {/* Header */}
        <div className="container mt-5">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <span className="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle rounded-pill px-3 py-2 mb-2">
                Cek Fakta Nutrisi
              </span>
              <h1 className="fw-bold display-6">Mitos atau Fakta?</h1>
              <p className="text-muted mt-2">
                Mengupas kebenaran di balik berbagai anggapan populer seputar
                gizi dan kesehatan berdasarkan bukti ilmiah.
              </p>
            </div>
          </div>
        </div>

        {/* Daftar Pasangan Mitos & Fakta */}
        <div className="container mt-4">
          <div className="d-flex flex-column gap-4">
            {daftarMitosFakta.map((item, index) => (
              <div
                key={index}
                className="card border-0 shadow-sm rounded-4 overflow-hidden"
              >
                <div className="row g-0">
                  {/* Kolom Kiri: Mitos */}
                  <div className="col-md-6 bg-danger-subtle bg-opacity-50 p-4 border-bottom border-md-bottom-0 border-md-end border-danger border-opacity-25">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <span className="badge bg-danger rounded-pill px-3">
                        MITOS #{index + 1}
                      </span>
                    </div>
                    <p className="fw-semibold text-dark mb-0">"{item.mitos}"</p>
                  </div>

                  {/* Kolom Kanan: Fakta */}
                  <div className="col-md-6 bg-white p-4 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <span className="badge bg-success rounded-pill px-3">
                          FAKTA ILMIAH
                        </span>
                      </div>
                      <p className="text-secondary small lh-base mb-2">
                        {item.fakta}
                      </p>
                    </div>
                    <div className="pt-2 border-top">
                      <small className="text-muted fst-italic">
                        Sumber: {item.sumber}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kesimpulan */}
        <div className="container mt-5">
          <div className="card border-0 bg-primary bg-gradient text-white rounded-4 shadow-sm p-4 p-md-5 text-center">
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <h2 className="h4 fw-bold mb-3">Kesimpulan</h2>
                <p className="text-white-50 mb-0 lh-lg">
                  Penting untuk selalu membedakan antara mitos dan fakta dalam
                  konteks gizi dan kesehatan. Dengan berpegang pada informasi
                  yang didukung bukti ilmiah, Anda dapat mengambil keputusan
                  yang lebih tepat terkait pola makan, pemenuhan nutrisi, serta
                  menjaga kualitas hidup jangka panjang.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Referensi */}
        <div className="container mt-4">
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
              <li className="mb-1">
                • Kementerian Kesehatan RI. (2019).{" "}
                <em>
                  Permenkes RI No. 28 Tahun 2019 tentang Angka Kecukupan Gizi
                  yang Dianjurkan untuk Masyarakat Indonesia
                </em>
                .
              </li>
              <li className="mb-1">
                • World Health Organization (WHO). (2015).{" "}
                <em>Guideline: Sugars Intake for Adults and Children</em>.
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
