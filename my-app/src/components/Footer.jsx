export default function Footer() {
  return (
    <footer className="bg-teal-700 text-white py-6 px-4">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Logo */}
        <div>
          <h3 className="text-2xl font-bold mb-3">TASH</h3>
          <p className="text-gray-200">
            Providing trusted, quality healthcare for the community with dedication and compassion.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-xl font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-200">
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Doctors</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-xl font-semibold mb-3">Services</h4>
          <ul className="space-y-2 text-gray-200">
            <li>Lab Test</li>
            <li>Health Check</li>
            <li>Heart Health</li>
            <li>Emergency Care</li>
            <li>Pharmacy</li>
            <li>Surgery</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xl font-semibold mb-3">Contact</h4>
          <p className="text-gray-200">Addis Ababa, Ethiopia</p>
          <p className="text-gray-200">Phone: +251 920763569</p>
          <p className="text-gray-200">Email: desalegngebey717@gmail.com</p>
        </div>

      </div>

      <div className="text-center text-gray-200 mt-8">
        © {new Date().getFullYear()} Tikur Anbessa Specialized Hospital. All rights reserved.
      </div>
    </footer>
  );
}
