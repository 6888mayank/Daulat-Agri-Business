import { Mail, MapPin, Wheat } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Wheat className="h-6 w-6" />
              <h3 className="text-lg font-bold">Daulat Agri Business</h3>
            </div>
            <p className="text-green-100 text-sm">
              From Farmers to Market — Clean, Graded, Quality Wheat
            </p>
            <p className="text-green-200 text-xs mt-2">
              Managed by Bismind Service Private Limited (Shubham)
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
            <div className="space-y-2 text-sm text-green-100">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <div>
                  <p>Amrut Nagari, Mangrul Pir Road</p>
                  <p>Khadaki, Akola – 444001</p>
                  <p>Maharashtra, India</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:garjesunil2014@gmail.com" className="hover:text-white">
                  garjesunil2014@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Unit Location</h4>
            <div className="text-sm text-green-100">
              <p>At Chincholi (Rudrayani)</p>
              <p>Tq. Barshitakali</p>
              <p>Dist. Akola, Maharashtra</p>
            </div>
          </div>
        </div>

        <div className="border-t border-green-800 mt-8 pt-8 text-center text-sm text-green-200">
          <p>&copy; {new Date().getFullYear()} Daulat Agri Business. All rights reserved.</p>
          <p className="mt-1">Owner: Sunil Garje</p>
        </div>
      </div>
    </footer>
  );
}
