import aboutImage from "../assets/image.jpg";

export default function AboutUs() {
  return (
    <section
      id="about"
      className="bg-[#e6f4f4] py-16 px-6"
    >
      <div
        className="
          max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center
          opacity-0 translate-y-10 animate-[fadeSlideUp_1s_ease-out_forwards]
        "
      >

        {/* Image */}
        <div
          className="
            h-80 rounded-lg shadow-lg bg-cover bg-center 
            transform transition duration-500 hover:scale-105 hover:shadow-2xl
            opacity-0 animate-[fadeIn_1.2s_ease-out_forwards]
          "
          style={{
            backgroundImage: `url(${aboutImage})`,
          }}
        ></div>

        {/* Text */}
        <div className="space-y-4">
          <h2
            className="
              text-4xl font-extrabold text-teal-700 mb-4 text-center
              opacity-0 animate-[fadeSlideUp_1.3s_ease-out_forwards]
            "
          >
            About Us
          </h2>

          <p
            className="
              text-gray-700 leading-relaxed
              opacity-0 animate-[fadeSlideUp_1.5s_ease-out_forwards]
            "
          >
            Tikur Anbessa Specialized Hospital (TASH) is the largest and most
            advanced referral hospital in Ethiopia. For decades, it has been a
            center of excellence for medical education, research, and specialized
            patient care.
          </p>

          <p
            className="
              text-gray-700 leading-relaxed
              opacity-0 animate-[fadeSlideUp_1.8s_ease-out_forwards]
            "
          >
            As a national referral institution, TASH is committed to delivering
            high-quality healthcare services with skilled professionals, modern
            equipment, and patient-centered care. Our dedication is to improve
            the well-being of communities across the nation.
          </p>

          <button
            className="
              bg-orange-500 text-white font-semibold px-6 py-3 rounded-md shadow-md mt-4
              hover:bg-orange-600 hover:scale-105 transition-all duration-300
              opacity-0 animate-[fadeSlideUp_2s_ease-out_forwards]
            "
          >
            Learn More
          </button>
        </div>
      </div>

      {/* Tailwind keyframes (custom animations) */}
      <style>{`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0px); }
        }

        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
