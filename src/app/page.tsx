import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import MiMundo from "@/components/MiMundo";
import SobreMi from "@/components/SobreMi";
import MuayThai from "@/components/MuayThai";
import MiEquipo from "@/components/MiEquipo";
import Trayectoria from "@/components/Trayectoria";
import Argentinos from "@/components/Argentinos";
import FueraDelGym from "@/components/FueraDelGym";
import LoQueComo from "@/components/LoQueComo";
import MiGente from "@/components/MiGente";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <MiMundo />
        <SobreMi />
        <MuayThai />
        <MiEquipo />
        <Trayectoria />
        <Argentinos />
        <FueraDelGym />
        <LoQueComo />
        <MiGente />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
