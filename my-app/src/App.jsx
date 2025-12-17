import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import Doctors from "./components/Doctors";
import Blog from "./components/Blog";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <AboutUs />
      <Services />
      <Doctors />
      <Blog />
      <Footer />
    </div>
  );
}
