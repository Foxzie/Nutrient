import { useState, useEffect } from "react";
import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer.jsx";
import Beranda from "./Beranda.jsx";
import MitosAtauFakta from "./mitos-atau-fakta.jsx";
import PanduanDanMenu from "./panduan-dan-menu.jsx";
import Penyakit from "./penyakit.jsx";
import KonsepGizi from "./konsep-gizi.jsx";

function App() {
  const [activePage, setActivePage] = useState("home");

  useEffect(() => {
    if (window.AOS) {
      window.AOS.init({
        once: true,
        duration: 800,
        offset: 50,
      });
      window.AOS.refreshHard();
    }
  }, [activePage]);

  return (
    <>
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main>
        {activePage === "home" && <Beranda setActivePage={setActivePage} />}
        {activePage === "mitos-atau-fakta" && <MitosAtauFakta />}
        {activePage === "panduan-dan-menu" && <PanduanDanMenu />}
        {activePage === "konsep-gizi" && <KonsepGizi />}
        {activePage === "penyakit" && <Penyakit />}
      </main>

      <Footer setActivePage={setActivePage} />
    </>
  );
}

export default App;
