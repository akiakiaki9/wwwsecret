import CasinoList from "./components/casino/CasinoList";
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <CasinoList />
      <Footer />
    </div>
  );
}