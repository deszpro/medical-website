import bImage from "../assets/doc6.jpg";
import bImage1 from "../assets/doc7.jpg";
import bImage2 from "../assets/doc8.jpg";
import bImage3 from "../assets/doc9.jpg";
import bImage4 from "../assets/doc10.jpg";

export default function Blog() {
  return (
    <section id="blog" className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto mb-12">
        <h2 className="text-4xl font-extrabold text-teal-700 mb-4">Latest Posts</h2>
        <p className="text-gray-700 max-w-2xl">
          Explore trusted medical articles, expert advice, and wellness insights from our healthcare team.
        </p>
      </div>

      {/* Blog Grid */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

        {/* Blog 1 */}
        <div className="bg-[#e6f4f4] rounded-lg shadow hover:shadow-lg transition overflow-hidden">
          <img src={bImage} className="w-full h-56 object-cover" />
          <div className="p-5">
            <h3 className="text-xl font-bold text-teal-700 mb-2">Understanding Heart Health</h3>
            <p className="text-gray-700">
              Discover essential tips on maintaining a strong heart through proper diet, exercise, and routine checkups.
            </p>
          </div>
        </div>

        {/* Blog 2 */}
        <div className="bg-[#e6f4f4] rounded-lg shadow hover:shadow-lg transition overflow-hidden">
          <img src={bImage1} className="w-full h-56 object-cover" />
          <div className="p-5">
            <h3 className="text-xl font-bold text-teal-700 mb-2">Why Annual Checkups Matter</h3>
            <p className="text-gray-700">
              Early detection saves lives—learn why yearly medical examinations are crucial for long-term wellness.
            </p>
          </div>
        </div>

        {/* Blog 3 */}
        <div className="bg-[#e6f4f4] rounded-lg shadow hover:shadow-lg transition overflow-hidden">
          <img src={bImage2} className="w-full h-56 object-cover" />
          <div className="p-5">
            <h3 className="text-xl font-bold text-teal-700 mb-2">Healthy Living Essentials</h3>
            <p className="text-gray-700">
              Simple lifestyle habits that boost immunity, improve energy, and support overall health.
            </p>
          </div>
        </div>

        {/* Blog 4 */}
        <div className="bg-[#e6f4f4] rounded-lg shadow hover:shadow-lg transition overflow-hidden">
          <img src={bImage3} className="w-full h-56 object-cover" />
          <div className="p-5">
            <h3 className="text-xl font-bold text-teal-700 mb-2">Managing Stress Effectively</h3>
            <p className="text-gray-700">
              Explore practical techniques for reducing stress and improving mental wellbeing.
            </p>
          </div>
        </div>

        {/* Blog 5 */}
        <div className="bg-[#e6f4f4] rounded-lg shadow hover:shadow-lg transition overflow-hidden">
          <img src={bImage4} className="w-full h-56 object-cover" />
          <div className="p-5">
            <h3 className="text-xl font-bold text-teal-700 mb-2">Benefits of a Balanced Diet</h3>
            <p className="text-gray-700">
              Learn how proper nutrition supports body function, prevents disease, and enhances daily performance.
            </p>
          </div>
        </div>

        {/* Blog 6 */}
        <div className="bg-[#e6f4f4] rounded-lg shadow hover:shadow-lg transition overflow-hidden">
          <img src={bImage2} className="w-full h-56 object-cover" />
          <div className="p-5">
            <h3 className="text-xl font-bold text-teal-700 mb-2">Importance of Lab Tests</h3>
            <p className="text-gray-700">
              Learn how routine laboratory tests help monitor health, diagnose illnesses, and guide treatment plans.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
