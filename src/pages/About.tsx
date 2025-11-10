import { Target, Heart, Users, Building2 } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      <div className="bg-gradient-to-r from-green-700 to-green-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Daulat Agri Business</h1>
          <p className="text-xl text-green-100">
            Building Bridges Between Farmers and Markets
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 text-lg">
              <p>
                Daulat Agri Business, operating as Daulat Farm, was founded with a vision to create
                a sustainable link between hardworking farmers and the broader market. Under the
                leadership of Sunil Garje and managed by Bismind Service Private Limited (Shubham),
                we have established ourselves as a trusted name in agricultural processing.
              </p>
              <p>
                Located in the agricultural heartland of Akola, Maharashtra, our journey began with
                a simple yet powerful idea: to ensure that the finest wheat from local farms reaches
                the market in its best possible form. Through dedication, modern technology, and
                unwavering commitment to quality, we have built a business that serves both farmers
                and consumers with equal care.
              </p>
              <p>
                Our processing unit at Chincholi (Rudrayani) in Barshitakali taluka represents our
                investment in quality infrastructure. Here, we employ state-of-the-art cleaning and
                grading equipment to process wheat to the highest standards, ensuring every 30 kg
                pack that leaves our facility meets strict quality benchmarks.
              </p>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Company Details</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-green-600 pl-4">
                <p className="text-sm text-gray-500 mb-1">Business Name</p>
                <p className="text-lg font-semibold text-gray-900">Daulat Agri Business</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <p className="text-sm text-gray-500 mb-1">Also Known As</p>
                <p className="text-lg font-semibold text-gray-900">Daulat Farm</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <p className="text-sm text-gray-500 mb-1">Managed By</p>
                <p className="text-lg font-semibold text-gray-900">Bismind Service Private Limited (Shubham)</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <p className="text-sm text-gray-500 mb-1">Owner</p>
                <p className="text-lg font-semibold text-gray-900">Sunil Garje</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4">
                <p className="text-sm text-gray-500 mb-1">Specialization</p>
                <p className="text-lg font-semibold text-gray-900">Wheat Cleaning, Grading & Packaging</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Mission</h3>
            <p className="text-gray-600">
              To deliver premium quality wheat products while supporting local farmers and maintaining sustainable practices
            </p>
          </div>

          <div className="text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Values</h3>
            <p className="text-gray-600">
              Quality, integrity, and fairness guide every decision we make in our business operations
            </p>
          </div>

          <div className="text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Farmer Partnership</h3>
            <p className="text-gray-600">
              We work directly with local farmers, ensuring fair prices and building long-term relationships
            </p>
          </div>

          <div className="text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Modern Facility</h3>
            <p className="text-gray-600">
              Our processing unit employs advanced technology for optimal cleaning and grading results
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-lg p-8 md:p-12 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Committed to Agricultural Excellence
            </h2>
            <p className="text-lg text-green-50 mb-8">
              At Daulat Agri Business, we believe in the power of agriculture to transform communities.
              By connecting farmers with markets through our quality processing services, we contribute
              to the agricultural economy of Akola and Maharashtra. Every grain of wheat we process
              carries our promise of quality and our commitment to the farmers who trust us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-white text-green-600 rounded-lg p-6 text-center flex-1 max-w-xs mx-auto">
                <p className="text-sm font-medium mb-1">Office Location</p>
                <p className="text-xs">Amrut Nagari, Mangrul Pir Road, Khadaki, Akola</p>
              </div>
              <div className="bg-white text-green-600 rounded-lg p-6 text-center flex-1 max-w-xs mx-auto">
                <p className="text-sm font-medium mb-1">Processing Unit</p>
                <p className="text-xs">Chincholi (Rudrayani), Barshitakali, Akola</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
