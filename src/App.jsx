import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer.jsx";
import Beranda from "./Beranda.jsx";
import MitosAtauFakta from "./mitos-atau-fakta.jsx";
import PanduanDanMenu from "./panduan-dan-menu.jsx";
import Penyakit from "./penyakit.jsx";

import KonsepGizi from "./konsep-gizi.jsx";
import { useState } from "react";
function App() {
  const [activePage, setActivePage] = useState("home");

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
