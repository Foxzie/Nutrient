export default function Navbar({ setActivePage }) {
  return (
    <>
      <nav
        class="navbar navbar-expand-lg bg-dark border-bottom border-body"
        data-bs-theme="dark"
      >
        <div class="container-fluid">
          <a
            class="navbar-brand"
            onClick={(e) => {
              e.preventDefault();
              setActivePage("home");
            }}
            href="Beranda.jsx"
          >
            Nutrient
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto gap-lg-3">
              <li class="nav-item">
                <a
                  class="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    setActivePage("home");
                  }}
                  href="Beranda.jsx"
                >
                  Home
                </a>
              </li>
              <li class="nav-item">
                <a
                  class="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    setActivePage("konsep-gizi");
                  }}
                  href="konsep-gizi.jsx"
                >
                  Konsep Gizi
                </a>
              </li>
              <li class="nav-item">
                <a
                  class="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    setActivePage("panduan-dan-menu");
                  }}
                  href="panduan-dan-menu.jsx"
                >
                  Panduan dan Menu
                </a>
              </li>

              <li class="nav-item">
                <a
                  class="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    setActivePage("mitos-atau-fakta");
                  }}
                  href="mitos-atau-fakta.jsx"
                >
                  Mitos dan Fakta
                </a>
              </li>

              <li class="nav-item">
                <a
                  class="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    setActivePage("penyakit");
                  }}
                  href="penyakit.jsx"
                >
                  Penyakit
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
