import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Fun Lizie & Co.</h3>
            <p className="text-white/90">
              Making every party unforgettable with professional entertainment services!
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone size={18} />
                <span>(555) FUN-PARTY</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={18} />
                <span>hello@funlizie.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={18} />
                <span>123 Party Lane, Funville, CA 90210</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Hours of Operation</h4>
            <div className="space-y-2">
              <div className="flex items-start space-x-2">
                <Clock size={18} className="mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Monday - Friday</p>
                  <p className="text-white/90">9:00 AM - 8:00 PM</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Clock size={18} className="mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Saturday - Sunday</p>
                  <p className="text-white/90">10:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <p className="hover:underline cursor-pointer">Services</p>
              <p className="hover:underline cursor-pointer">Gallery</p>
              <p className="hover:underline cursor-pointer">Book Appointment</p>
              <p className="hover:underline cursor-pointer">FAQ</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-white/90">
            &copy; {new Date().getFullYear()} Fun Lizie & Co. All rights reserved. Spreading joy one party at a time!
          </p>
        </div>
      </div>
    </footer>
  );
}
