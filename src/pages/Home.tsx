import { Wheat, Users, Award, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-white">
      <div className="relative bg-gradient-to-br from-green-800 to-green-600 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              From Farmers to Market
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100">
              Clean, Graded, Quality Wheat
            </p>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-green-50">
              Daulat Agri Business specializes in cleaning, grading, and packaging premium wheat,
              bridging the gap between farmers and the market with trust and quality.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Daulat Agri Business?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We are committed to delivering the finest quality wheat through our state-of-the-art processing facility
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-green-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
            <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wheat className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Quality</h3>
            <p className="text-gray-600">
              Thoroughly cleaned and graded wheat meeting the highest quality standards
            </p>
          </div>

          <div className="bg-green-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
            <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Direct from Farmers</h3>
            <p className="text-gray-600">
              Raw material sourced directly from local farmers and agricultural markets
            </p>
          </div>

          <div className="bg-green-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
            <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Professional Packaging</h3>
            <p className="text-gray-600">
              Expertly packaged in 30 kg packs, ready for market distribution
            </p>
          </div>

          <div className="bg-green-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
            <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Trusted Partner</h3>
            <p className="text-gray-600">
              Managed by Bismind Service Private Limited with years of expertise
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Commitment to Excellence
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                At Daulat Agri Business, we understand the importance of quality in agricultural products.
                Our modern facility at Chincholi (Rudrayani) is equipped with advanced cleaning and grading
                machinery to ensure every grain meets our strict quality standards.
              </p>
              <p className="text-lg text-gray-600">
                We work closely with farmers across Akola district, ensuring fair procurement practices
                while delivering premium wheat to the market. Our 30 kg packaging is designed for
                convenience and maintains freshness throughout distribution.
              </p>
            </div>
            <div className="bg-green-600 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-white text-green-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                    1
                  </div>
                  <p className="text-green-50">Processing unit located at Chincholi, Barshitakali, Akola</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-white text-green-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                    2
                  </div>
                  <p className="text-green-50">Direct procurement from local farmers and agricultural markets</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-white text-green-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                    3
                  </div>
                  <p className="text-green-50">State-of-the-art cleaning and grading technology</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-white text-green-600 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                    4
                  </div>
                  <p className="text-green-50">Professional packaging in 30 kg market-ready packs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
