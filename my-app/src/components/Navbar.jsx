import { useState } from "react";
import ContactModal from "./ContactModal";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [openModal, setOpenModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);   // close menu on click
  };

  return (
    <>
      <nav className="w-full bg-teal-600 text-white py-4 shadow-md fixed top-0 left-0 z-50">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* Logo */}
          <h1
            className="text-2xl font-bold cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            TASH.
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8 text-lg">
            <li className="hover:text-gray-200 cursor-pointer" onClick={() => scrollToSection("home")}>
              Home
            </li>
            <li className="hover:text-gray-200 cursor-pointer" onClick={() => scrollToSection("about")}>
              About Us
            </li>
            <li className="hover:text-gray-200 cursor-pointer" onClick={() => scrollToSection("services")}>
              Services
            </li>
            <li className="hover:text-gray-200 cursor-pointer" onClick={() => scrollToSection("doctors")}>
              Doctors
            </li>
            <li className="hover:text-gray-200 cursor-pointer" onClick={() => scrollToSection("blog")}>
              Blog
            </li>
          </ul>

          {/* Desktop Contact Button */}
          <button
            onClick={() => setOpenModal(true)}
            className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 rounded-md shadow"
          >
            Contact Us
          </button>

          {/* Mobile Menu Icon */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-teal-700 text-white px-6 py-6 space-y-6 animate-slideDown">

            {/* Menu Items */}
            <div className="flex flex-col items-center space-y-4 text-lg">
              <p onClick={() => scrollToSection("home")} className="cursor-pointer hover:text-gray-200">
                Home
              </p>
              <p onClick={() => scrollToSection("about")} className="cursor-pointer hover:text-gray-200">
                About Us
              </p>
              <p onClick={() => scrollToSection("services")} className="cursor-pointer hover:text-gray-200">
                Services
              </p>
              <p onClick={() => scrollToSection("doctors")} className="cursor-pointer hover:text-gray-200">
                Doctors
              </p>
              <p onClick={() => scrollToSection("blog")} className="cursor-pointer hover:text-gray-200">
                Blog
              </p>
            </div>

            {/* Small Contact Button */}
            <div className="flex justify-center">
              <button
                onClick={() => {
                  setOpenModal(true);
                  setMenuOpen(false);
                }}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 rounded-md shadow text-sm"
              >
                Contact Us
              </button>
            </div>

          </div>
        )}
      </nav>

      {openModal && <ContactModal close={() => setOpenModal(false)} />}
    </>
  );
}
