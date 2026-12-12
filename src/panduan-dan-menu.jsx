function App() {
  return (
    <>
      <main className="pb-5">
        {/* Header Section */}
        <div className="container mt-5">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2 mb-2">
                Pola Hidup Sehat
              </span>
              <h1 className="fw-bold display-6">Panduan dan Menu</h1>
              <p className="text-muted mt-2">
                Berikut adalah panduan dan menu harian yang dapat membantu Anda
                dalam menjaga pola makan sehat dan seimbang.
              </p>
            </div>
          </div>

          {/* Bagian 1: Panduan Umum & Contoh Menu Harian dalam bentuk Card */}
          <div className="row g-4 mt-3">
            {/* Kolom Kiri: Panduan Umum */}
            <div className="col-lg-6">
              <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-header bg-primary text-white border-0 rounded-top-4 py-3 px-4">
                  <h2 className="h5 fw-bold mb-0">Panduan Umum</h2>
                </div>
                <div className="card-body p-4">
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item px-0 py-3">
                      <div className="fw-bold text-primary mb-1">
                        1. Sarapan Sehat
                      </div>
                      <span className="text-secondary small">
                        Mulailah hari Anda dengan sarapan yang mengandung
                        karbohidrat kompleks, protein, dan serat. Contohnya
                        adalah oatmeal dengan buah-buahan dan kacang.
                      </span>
                    </li>
                    <li className="list-group-item px-0 py-3">
                      <div className="fw-bold text-primary mb-1">
                        2. Makan Siang Seimbang
                      </div>
                      <span className="text-secondary small">
                        Pastikan makan siang Anda mengandung sayuran, protein
                        (seperti ayam, ikan, atau tahu), dan karbohidrat sehat
                        (seperti nasi merah atau quinoa).
                      </span>
                    </li>
                    <li className="list-group-item px-0 py-3">
                      <div className="fw-bold text-primary mb-1">
                        3. Camilan Sehat
                      </div>
                      <span className="text-secondary small">
                        Pilih camilan yang rendah gula dan tinggi serat, seperti
                        buah-buahan segar, kacang-kacangan, atau yogurt rendah
                        lemak.
                      </span>
                    </li>
                    <li className="list-group-item px-0 py-3">
                      <div className="fw-bold text-primary mb-1">
                        4. Makan Malam Ringan
                      </div>
                      <span className="text-secondary small">
                        Hindari makan malam yang terlalu berat. Pilih makanan
                        yang mudah dicerna, seperti sup sayuran atau salad
                        dengan protein ringan.
                      </span>
                    </li>
                    <li className="list-group-item px-0 pt-3 pb-0">
                      <div className="fw-bold text-primary mb-1">
                        5. Minum Air yang Cukup
                      </div>
                      <span className="text-secondary small">
                        Pastikan Anda minum cukup air sepanjang hari untuk
                        menjaga hidrasi tubuh.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Kolom Kanan: Contoh Menu Harian */}
            <div className="col-lg-6">
              <div className="card h-100 border-0 shadow-sm rounded-4 bg-light">
                <div className="card-header bg-success text-white border-0 rounded-top-4 py-3 px-4">
                  <h2 className="h5 fw-bold mb-0">Contoh Menu Harian</h2>
                </div>
                <div className="card-body p-4 d-flex flex-column justify-content-between gap-3">
                  <div className="p-3 bg-white rounded-3 shadow-sm border-start border-4 border-warning">
                    <span className="badge bg-warning text-dark mb-1">
                      Sarapan
                    </span>
                    <p className="mb-0 text-dark small">
                      Oatmeal dengan potongan buah-buahan dan kacang almond.
                    </p>
                  </div>

                  <div className="p-3 bg-white rounded-3 shadow-sm border-start border-4 border-success">
                    <span className="badge bg-success mb-1">Makan Siang</span>
                    <p className="mb-0 text-dark small">
                      Nasi merah, ayam panggang, sayuran kukus, dan salad segar.
                    </p>
                  </div>

                  <div className="p-3 bg-white rounded-3 shadow-sm border-start border-4 border-info">
                    <span className="badge bg-info text-dark mb-1">
                      Camilan Sore
                    </span>
                    <p className="mb-0 text-dark small">
                      Yogurt rendah lemak dengan potongan buah-buahan.
                    </p>
                  </div>

                  <div className="p-3 bg-white rounded-3 shadow-sm border-start border-4 border-primary">
                    <span className="badge bg-primary mb-1">Makan Malam</span>
                    <p className="mb-0 text-dark small">
                      Sup sayuran dengan potongan tahu dan roti gandum.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bagian Gambar Pemisah Sebelum Tips Tambahan */}
        <div className="container mt-5">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="ratio ratio-21x9">
              <img
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80"
                alt="Menu Makanan Sehat Seimbang"
                className="w-100 h-100 object-fit-cover"
              />
            </div>
          </div>
        </div>

        {/* Bagian 2: Tips Tambahan dalam Grid 3 Kolom */}
        <div className="container mt-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold">Tips Tambahan</h2>
            <p className="text-muted small">
              Kebiasaan kecil yang berdampak besar bagi kesehatan jangka panjang
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 p-3 text-center">
                <div className="card-body">
                  <span className="badge rounded-circle bg-primary fs-6 px-3 py-2 mb-3">
                    1
                  </span>
                  <h3 className="h6 fw-bold">Variasi Makanan</h3>
                  <p className="text-muted small mb-0">
                    Cobalah untuk mengonsumsi berbagai jenis makanan agar tubuh
                    mendapatkan semua nutrisi yang dibutuhkan.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 p-3 text-center">
                <div className="card-body">
                  <span className="badge rounded-circle bg-success fs-6 px-3 py-2 mb-3">
                    2
                  </span>
                  <h3 className="h6 fw-bold">Hindari Makanan Olahan</h3>
                  <p className="text-muted small mb-0">
                    Kurangi konsumsi makanan olahan yang tinggi gula, garam, dan
                    lemak jenuh.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 p-3 text-center">
                <div className="card-body">
                  <span className="badge rounded-circle bg-warning text-dark fs-6 px-3 py-2 mb-3">
                    3
                  </span>
                  <h3 className="h6 fw-bold">Perhatikan Porsi Makan</h3>
                  <p className="text-muted small mb-0">
                    Jangan makan terlalu banyak dalam satu kali makan agar
                    metabolisme tetap terjaga.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
