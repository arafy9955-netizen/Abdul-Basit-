export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark border-t border-dark-light py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-display text-4xl text-primary mb-4">FITZONE</h3>
            <p className="text-gray-400 mb-4 max-w-md">
              Transform your body and mind with our world-class fitness programs, 
              expert trainers, and state-of-the-art facilities.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-dark-lighter hover:bg-primary rounded-full flex items-center justify-center transition-colors duration-200">
                <span className="text-white text-sm font-bold">f</span>
              </a>
              <a href="#" className="w-10 h-10 bg-dark-lighter hover:bg-primary rounded-full flex items-center justify-center transition-colors duration-200">
                <span className="text-white text-sm font-bold">t</span>
              </a>
              <a href="#" className="w-10 h-10 bg-dark-lighter hover:bg-primary rounded-full flex items-center justify-center transition-colors duration-200">
                <span className="text-white text-sm font-bold">in</span>
              </a>
              <a href="#" className="w-10 h-10 bg-dark-lighter hover:bg-primary rounded-full flex items-center justify-center transition-colors duration-200">
                <span className="text-white text-sm font-bold">ig</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#features" className="text-gray-400 hover:text-primary transition-colors">Features</a></li>
              <li><a href="#classes" className="text-gray-400 hover:text-primary transition-colors">Classes</a></li>
              <li><a href="#trainers" className="text-gray-400 hover:text-primary transition-colors">Trainers</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-primary transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>123 Fitness Street</li>
              <li>Gym City, GC 12345</li>
              <li className="pt-2">(555) 123-4567</li>
              <li>info@fitzone.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-dark-light pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} FitZone. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
