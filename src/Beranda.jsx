import { useEffect } from "react";
import slide1 from "./assets/slide1.jpg";
import slide2 from "./assets/slide2.jpg";
import slide3 from "./assets/slide3.jpg";
import slide4 from "./assets/slide4.jpg";

function Beranda({ setActivePage }) {
  useEffect(() => {
    // Memastikan AOS mengenali elemen baru saat berpindah halaman di React
    if (window.AOS) {
      window.AOS.refresh();
    }
  }, []);

  const pindahHalaman = (halaman) => {
    if (setActivePage) {
      setActivePage(halaman);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <main className="pb-5">
      {/* 1. Carousel Hero Section */}
      <div
        id="carouselExampleInterval"
        className="carousel slide mt-3"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleInterval"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleInterval"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleInterval"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleInterval"
            data-bs-slide-to="3"
            aria-label="Slide 4"
          ></button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active" data-bs-interval="5000">
            <div className="ratio ratio-16x9">
              <img
                src={slide1}
                className="d-block w-100 h-100 object-fit-cover"
                alt="Slide 1"
              />
            </div>
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded-4 px-4 py-3">
              <h5 className="fw-bold mb-1">Pahami Gizi Seimbang</h5>
              <p className="small mb-0">
                Kenali kebutuhan makro dan mikronutrien untuk tubuh yang lebih
                bugar.
              </p>
            </div>
          </div>

          <div className="carousel-item" data-bs-interval="5000">
            <div className="ratio ratio-16x9">
              <img
                src={slide2}
                className="d-block w-100 h-100 object-fit-cover"
                alt="Slide 2"
              />
            </div>
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded-4 px-4 py-3">
              <h5 className="fw-bold mb-1">Panduan & Menu Harian</h5>
              <p className="small mb-0">
                Inspirasi menu sehat dari sarapan hingga makan malam yang mudah
                diterapkan.
              </p>
            </div>
          </div>

          <div className="carousel-item" data-bs-interval="5000">
            <div className="ratio ratio-16x9">
              <img
                src={slide3}
                className="d-block w-100 h-100 object-fit-cover"
                alt="Slide 3"
              />
            </div>
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded-4 px-4 py-3">
              <h5 className="fw-bold mb-1">Cek Mitos atau Fakta</h5>
              <p className="small mb-0">
                Luruskan berbagai anggapan keliru seputar makanan berdasarkan
                bukti ilmiah.
              </p>
            </div>
          </div>

          <div className="carousel-item" data-bs-interval="5000">
            <div className="ratio ratio-16x9">
              <img
                src={slide4}
                className="d-block w-100 h-100 object-fit-cover"
                alt="Slide 4"
              />
            </div>
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded-4 px-4 py-3">
              <h5 className="fw-bold mb-1">Cegah Risiko Penyakit Gizi</h5>
              <p className="small mb-0">
                Jaga pola makan dan gaya hidup sehat untuk kesehatan jangka
                panjang.
              </p>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleInterval"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleInterval"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* 2. Selamat Datang di Nutrient */}
      <div className="container mt-5">
        <div className="row align-items-center g-4">
          <div
            className="col-lg-6"
            data-aos="fade-right"
            data-aos-duration="900"
          >
            <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2 mb-3">
              Edukasi Kesehatan & Nutrisi
            </span>
            <h1 className="fw-bold display-6 mb-3">
              Selamat Datang di Nutrient
            </h1>
            <p className="text-secondary lh-lg mb-4">
              Nutrient adalah aplikasi yang dirancang untuk membantu Anda
              memahami konsep gizi dan memberikan panduan serta menu yang sesuai
              dengan kebutuhan nutrisi Anda. Dengan Nutrient, Anda dapat
              mengeksplorasi berbagai informasi tentang gizi, penyakit terkait
              gizi, serta mendapatkan panduan dan menu yang dapat membantu Anda
              mencapai gaya hidup sehat.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => pindahHalaman("konsep-gizi")}
                className="btn btn-primary rounded-pill px-4"
              >
                Mulai Belajar Gizi
              </button>
              <button
                type="button"
                onClick={() => pindahHalaman("panduan-dan-menu")}
                className="btn btn-outline-success rounded-pill px-4"
              >
                Lihat Menu Sehat
              </button>
            </div>
          </div>
          <div
            className="col-lg-6"
            data-aos="fade-left"
            data-aos-duration="900"
            data-aos-delay="150"
          >
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="ratio ratio-16x9">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80"
                  alt="Gizi Seimbang"
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Apa itu Konsep Gizi */}
      <div
        className="container mt-5"
        data-aos="zoom-in-up"
        data-aos-duration="800"
      >
        <div className="card border-0 bg-primary bg-gradient text-white rounded-4 shadow-sm p-4 p-md-5 text-center">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <h2 className="fw-bold mb-3">Apa itu Konsep Gizi?</h2>
              <p className="text-white-50 mb-0 lh-lg">
                Konsep gizi merujuk pada pemahaman tentang bagaimana nutrisi
                bekerja dalam tubuh manusia dan bagaimana makanan dapat
                mempengaruhi kesehatan. Gizi adalah ilmu yang mempelajari
                komposisi dan fungsi zat-zat gizi dalam makanan serta bagaimana
                tubuh memproses dan menggunakan zat-zat gizi tersebut.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Ringkasan Materi & Fitur Aplikasi (Rangkuman Halaman Lain) */}
      <div className="container mt-5">
        <div
          className="text-center mb-4"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-2 mb-2">
            Ringkasan Materi
          </span>
          <h2 className="fw-bold">Jelajahi Topik Utama di Nutrient</h2>
          <p className="text-muted small">
            Rangkuman singkat seluruh materi edukasi gizi yang tersedia di dalam
            aplikasi ini
          </p>
        </div>

        <div className="row g-4">
          {/* Ringkasan 1: Konsep Gizi */}
          <div
            className="col-md-6 col-lg-3"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="0"
          >
            <div className="card h-100 border-0 shadow-sm rounded-4 p-3 d-flex flex-column justify-content-between">
              <div className="card-body">
                <span className="badge bg-primary mb-3">01. Konsep Gizi</span>
                <h3 className="h6 fw-bold">Makro, Mikro & 4 Pilar Gizi</h3>
                <p className="text-muted small mb-0">
                  Mengenal fungsi karbohidrat, protein, lemak, vitamin, mineral,
                  serat, serta 4 Pilar Gizi Seimbang menurut Kemenkes RI.
                </p>
              </div>
              <div className="card-footer bg-transparent border-0 pt-0">
                <button
                  type="button"
                  onClick={() => pindahHalaman("konsep-gizi")}
                  className="btn btn-sm btn-outline-primary w-100 rounded-pill"
                >
                  Buka Konsep Gizi
                </button>
              </div>
            </div>
          </div>

          {/* Ringkasan 2: Panduan dan Menu */}
          <div
            className="col-md-6 col-lg-3"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="150"
          >
            <div className="card h-100 border-0 shadow-sm rounded-4 p-3 d-flex flex-column justify-content-between">
              <div className="card-body">
                <span className="badge bg-success mb-3">
                  02. Panduan & Menu
                </span>
                <h3 className="h6 fw-bold">Pola Makan & Jadwal Harian</h3>
                <p className="text-muted small mb-0">
                  Panduan sarapan, makan siang seimbang, camilan rendah gula,
                  makan malam ringan, hingga contoh menu harian praktis.
                </p>
              </div>
              <div className="card-footer bg-transparent border-0 pt-0">
                <button
                  type="button"
                  onClick={() => pindahHalaman("panduan-dan-menu")}
                  className="btn btn-sm btn-outline-success w-100 rounded-pill"
                >
                  Buka Panduan & Menu
                </button>
              </div>
            </div>
          </div>

          {/* Ringkasan 3: Mitos atau Fakta */}
          <div
            className="col-md-6 col-lg-3"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="300"
          >
            <div className="card h-100 border-0 shadow-sm rounded-4 p-3 d-flex flex-column justify-content-between">
              <div className="card-body">
                <span className="badge bg-warning text-dark mb-3">
                  03. Mitos vs Fakta
                </span>
                <h3 className="h6 fw-bold">Fakta Ilmiah Seputar Nutrisi</h3>
                <p className="text-muted small mb-0">
                  Meluruskan anggapan keliru soal nasi malam, lemak sehat, gula
                  madu, suplemen, hingga air dingin berdasarkan rujukan WHO &
                  Kemenkes.
                </p>
              </div>
              <div className="card-footer bg-transparent border-0 pt-0">
                <button
                  type="button"
                  onClick={() => pindahHalaman("mitos-atau-fakta")}
                  className="btn btn-sm btn-outline-warning text-dark w-100 rounded-pill"
                >
                  Buka Mitos & Fakta
                </button>
              </div>
            </div>
          </div>

          {/* Ringkasan 4: Penyakit Terkait Gizi */}
          <div
            className="col-md-6 col-lg-3"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="450"
          >
            <div className="card h-100 border-0 shadow-sm rounded-4 p-3 d-flex flex-column justify-content-between">
              <div className="card-body">
                <span className="badge bg-danger mb-3">
                  04. Penyakit Terkait Gizi
                </span>
                <h3 className="h6 fw-bold">Pencegahan & Edukasi Risiko</h3>
                <p className="text-muted small mb-0">
                  Memahami berbagai gangguan kesehatan akibat kekurangan atau
                  kelebihan zat gizi serta cara pencegahannya sejak dini.
                </p>
              </div>
              <div className="card-footer bg-transparent border-0 pt-0">
                <button
                  type="button"
                  onClick={() => pindahHalaman("penyakit")}
                  className="btn btn-sm btn-outline-danger w-100 rounded-pill"
                >
                  Buka Info Penyakit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Beranda;
