import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-400" />
                <span>venkateshsappagaddi@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-400" />
                <span>+91 85200 35963</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-orange-400" />
                <span>A.P., India</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="hover:text-orange-400 transition-colors">About</a>
              </li>
              <li>
                <a href="#services" className="hover:text-orange-400 transition-colors">Services</a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/venkatesh-sappagaddi-9b79b143?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-400 transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="https://m.facebook.com/S.V.V.RAO/" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400 mb-2">
            © 2024 Venkatesh Sappagaddi - Certified Psychologist. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Website Designed by <span className="text-orange-400">Akana Sri Venkata Narasimha</span> & <span className="text-orange-400">Jarugu Leela Sri Ram</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
