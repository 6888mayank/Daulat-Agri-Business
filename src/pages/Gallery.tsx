import { Image as ImageIcon } from 'lucide-react';

export default function Gallery() {
  const galleryCategories = [
    {
      title: 'Wheat Fields',
      description: 'Premium wheat sourced from local farms',
      images: 8
    },
    {
      title: 'Processing Facility',
      description: 'Our modern cleaning and grading equipment',
      images: 6
    },
    {
      title: 'Quality Control',
      description: 'Rigorous inspection and grading process',
      images: 5
    },
    {
      title: 'Packaging',
      description: 'Professional 30 kg packaging process',
      images: 7
    },
    {
      title: 'Storage & Distribution',
      description: 'Proper storage and ready for market',
      images: 4
    },
    {
      title: 'Our Team',
      description: 'Dedicated professionals ensuring quality',
      images: 5
    }
  ];

  return (
    <div className="bg-white">
      <div className="bg-gradient-to-r from-green-700 to-green-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-xl text-green-100">
            A Visual Journey Through Our Operations
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            See Our Work in Action
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our facility, processes, and the journey of wheat from farm to market.
            These images showcase our commitment to quality and modern agricultural practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryCategories.map((category, index) => (
            <div key={index} className="bg-white border-2 border-gray-100 rounded-lg overflow-hidden hover:shadow-xl transition-all hover:border-green-200">
              <div className="aspect-video bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
                <div className="text-center">
                  <ImageIcon className="h-16 w-16 text-green-600 mx-auto mb-2 opacity-50" />
                  <p className="text-green-700 font-medium">{category.images} Images</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
                <p className="text-gray-600">{category.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-green-50 rounded-lg p-8 md:p-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Experience Our Facility
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Our gallery showcases the complete journey of wheat processing at Daulat Agri Business.
              From the golden wheat fields of Akola to our state-of-the-art processing facility at
              Chincholi (Rudrayani), witness how we maintain quality at every step.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">What You'll See</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Golden wheat fields from partner farms
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Advanced cleaning machinery in action
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Grading systems ensuring quality
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Professional packaging operations
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Our Commitment</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Transparent operations and processes
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Modern facility infrastructure
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Skilled workforce dedication
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Quality at every stage
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center bg-gradient-to-r from-green-600 to-green-500 rounded-lg p-8 md:p-12 text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Visit Our Facility
          </h2>
          <p className="text-lg text-green-50 mb-6 max-w-2xl mx-auto">
            Interested in seeing our operations firsthand? We welcome visits to our processing unit
            at Chincholi (Rudrayani), Barshitakali, Akola. Contact us to arrange a tour.
          </p>
          <p className="text-green-100">
            Located in the heart of Maharashtra's agricultural region
          </p>
        </div>
      </div>
    </div>
  );
}
