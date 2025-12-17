import { useState, useEffect, useRef } from "react";
import { FaArrowCircleLeft, FaArrowCircleRight } from "react-icons/fa";

import doc1 from "../assets/doc1.jpg";
import doc2 from "../assets/doc2.jpg";
import doc3 from "../assets/doc3.jpg";
import doc4 from "../assets/doc4.jpg";
import doc5 from "../assets/doc5.jpg";

export default function Doctors() {
  const doctors = [
    { name: "Dr. Dejen Kebede", role: "Cardiologist", img: doc1 },
    {
      name: "Dr. Kidist Tesfaye",
      role: "General Surgeon",
      img: "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    { name: "Dr. Maru Abebe", role: "Pediatric Specialist", img: doc2 },
    { name: "Dr. Hana Tadesse", role: "Neurologist", img: doc3 },
    { name: "Dr. Selemon Mulu", role: "Radiologist", img: doc4 },
    { name: "Dr. Bereket Lemma", role: "Internal Medicine", img: doc5 },
    { name: "Dr. Gech Ayele", role: "Internal Medicine", img: doc5 },
  ];

  const sliderRef = useRef(null);

  const getVisibleCards = () => {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  };

  const [visible, setVisible] = useState(getVisibleCards());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleAnimation, setVisibleAnimation] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setVisible(getVisibleCards());
      setCurrentIndex(0);
      sliderRef.current.style.transform = "translateX(0px)";
    };

    window.addEventListener("resize", handleResize);

    // Scroll animation trigger
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisibleAnimation(true);
      },
      { threshold: 0.3 }
    );

    observer.observe(document.getElementById("doctors"));

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, []);

  const maxIndex = doctors.length - visible;
  const nextSlide = () => currentIndex < maxIndex && setCurrentIndex(currentIndex + 1);
  const prevSlide = () => currentIndex > 0 && setCurrentIndex(currentIndex - 1);

  const cardWidth = 300;

  useEffect(() => {
    sliderRef.current.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  }, [currentIndex]);

  return (
    <section
      id="doctors"
      className={`py-16 px-6 bg-white transition-all duration-1000 ${
        visibleAnimation ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-4">
        <div>
          <h2 className="text-3xl font-extrabold text-teal-700">Our Doctors</h2>
          <p className="text-gray-600 mt-4">
            Skilled and caring specialists providing trusted medical care.
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={prevSlide}
            className="bg-teal-100 p-2 rounded-full hover:bg-teal-200 transition duration-300"
          >
            <FaArrowCircleLeft size={22} className="text-teal-700" />
          </button>

          <button
            onClick={nextSlide}
            className="bg-teal-100 p-2 rounded-full hover:bg-teal-200 transition duration-300"
          >
            <FaArrowCircleRight size={22} className="text-teal-700" />
          </button>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto overflow-hidden">
        <div
          ref={sliderRef}
          className="flex gap-6 transition-transform duration-500"
          style={{ width: doctors.length * cardWidth }}
        >
          {doctors.map((doc, i) => (
            <div
              key={i}
              className="min-w-[300px] rounded-xl shadow-md overflow-hidden bg-white cursor-pointer
              transition-all duration-300 transform hover:scale-[1.04] hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={doc.img}
                  alt={doc.name}
                  className="w-full h-64 object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="py-4 text-center">
                <h3 className="text-lg font-bold text-gray-900">{doc.name}</h3>
                <p className="text-gray-600">{doc.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
