import {FaFlask,FaHeartbeat, FaUserShield, FaClinicMedical,FaPills,FaBriefcaseMedical,} from "react-icons/fa";

export default function Services() {
  return (
    <section id="services" className="py-16 px-6 bg-white">
      
      {/* Top Heading + Button Animation */}
      <div
        className="
          max-w-7xl mx-auto flex justify-between items-center mb-4
          opacity-0 translate-y-5 animate-[fadeSlideUp_0.8s_ease-out_forwards]
        "
      >
        <div>
          <h2 className="text-3xl font-extrabold text-teal-700">
            Our Services
          </h2>
          <p className="text-gray-600 mt-4">
            We provide high-quality medical care supported by experienced professionals and modern facilities.
          </p>
        </div>

        <button
          className="
            bg-orange-500 text-white px-4 py-2 rounded-md text-sm shadow
            hover:bg-orange-600 hover:scale-105 transition-all duration-300
          "
        >
          See Services
        </button>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

        {/* Lab Test */}
        <div
          className="
            bg-white p-8 rounded-xl shadow-md text-center 
            opacity-0 translate-y-6 
            animate-[fadeSlideUp_1s_ease-out_forwards]
            hover:shadow-xl hover:scale-[1.03] transition-all duration-300
          "
        >
          <FaFlask className="text-teal-600 text-4xl mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Lab Test</h3>
          <p className="text-gray-600 text-sm mb-4">
            Accurate laboratory testing including blood work, urine analysis, and diagnostic screenings performed with modern equipment.
          </p>
          <a className="text-teal-700 hover:text-teal-400 font-semibold cursor-pointer">Learn more</a>
        </div>

        {/* Health Check */}
        <div
          className="
            bg-white p-8 rounded-xl shadow-md text-center 
            opacity-0 translate-y-6 
            animate-[fadeSlideUp_1.2s_ease-out_forwards]
            hover:shadow-xl hover:scale-[1.03] transition-all duration-300
          "
        >
          <FaUserShield className="text-teal-600 text-4xl mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Health Check</h3>
          <p className="text-gray-600 text-sm mb-4">
            Comprehensive medical checkups designed to assess your overall health and detect conditions early.
          </p>
          <a className="text-teal-700 hover:text-teal-400 font-semibold cursor-pointer">Learn more</a>
        </div>

        {/* Heart Health */}
        <div
          className="
            bg-white p-8 rounded-xl shadow-md text-center 
            opacity-0 translate-y-6 
            animate-[fadeSlideUp_1.4s_ease-out_forwards]
            hover:shadow-xl hover:scale-[1.03] transition-all duration-300
          "
        >
          <FaHeartbeat className="text-teal-600 text-4xl mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Heart Health</h3>
          <p className="text-gray-600 text-sm mb-4">
            Specialized cardiology services including ECG, heart monitoring, diagnosis, and long-term management.
          </p>
          <a className="text-teal-700 hover:text-teal-400 font-semibold cursor-pointer">Learn more</a>
        </div>

        {/* Emergency Care */}
        <div
          className="
            bg-white p-8 rounded-xl shadow-md text-center 
            opacity-0 translate-y-6 
            animate-[fadeSlideUp_1.6s_ease-out_forwards]
            hover:shadow-xl hover:scale-[1.03] transition-all duration-300
          "
        >
          <FaClinicMedical className="text-teal-600 text-4xl mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Emergency Care</h3>
          <p className="text-gray-600 text-sm mb-4">
            24/7 emergency services providing rapid response to critical injuries and urgent medical needs.
          </p>
          <a className="text-teal-700 hover:text-teal-400 font-semibold cursor-pointer">Learn more</a>
        </div>

        {/* Pharmacy Services */}
        <div
          className="
            bg-white p-8 rounded-xl shadow-md text-center 
            opacity-0 translate-y-6 
            animate-[fadeSlideUp_1.8s_ease-out_forwards]
            hover:shadow-xl hover:scale-[1.03] transition-all duration-300
          "
        >
          <FaPills className="text-teal-600 text-4xl mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Pharmacy Services</h3>
          <p className="text-gray-600 text-sm mb-4">
            Fully stocked pharmacy providing prescribed medications, health products, and professional guidance.
          </p>
          <a className="text-teal-700 hover:text-teal-400 font-semibold cursor-pointer">Learn more</a>
        </div>

        {/* Surgery */}
        <div
          className="
            bg-white p-8 rounded-xl shadow-md text-center 
            opacity-0 translate-y-6 
            animate-[fadeSlideUp_2s_ease-out_forwards]
            hover:shadow-xl hover:scale-[1.03] transition-all duration-300
          "
        >
          <FaBriefcaseMedical className="text-teal-600 text-4xl mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Surgery & Operation</h3>
          <p className="text-gray-600 text-sm mb-4">
            Safe and efficient surgical procedures performed by skilled surgeons using modern technologies.
          </p>
          <a className="text-teal-700 hover:text-teal-400 font-semibold cursor-pointer">Learn more</a>
        </div>
      </div>

      {/* Tailwind Animations */}
      <style>{`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0px); }
        }
      `}</style>
    </section>
  );
}
