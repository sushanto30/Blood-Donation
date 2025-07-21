const Footer = () => {
  return (
    <footer className="bg-red-50 text-gray-700 px-4 py-10  ">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Site Info */}
        <div>
          <h2 className="text-2xl font-bold text-red-600 mb-4">BloodCare</h2>
          <p className="text-sm">
            Empowering life through blood donation. Your little effort can save a life.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold text-red-600 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-red-500">Home</a></li>
            <li><a href="/donate" className="hover:text-red-500">Donate</a></li>
            <li><a href="/request" className="hover:text-red-500">Request</a></li>
            <li><a href="/contact" className="hover:text-red-500">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-red-600 mb-3">Contact</h3>
          <p className="text-sm">📧 support@bloodcare.com</p>
          <p className="text-sm">📞 +880 1234-567890</p>
          <p className="text-sm">📍 Dhaka, Bangladesh</p>
        </div>
      </div>

      <hr className="my-6 border-red-200" />

      <div className="text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} BloodCare. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
