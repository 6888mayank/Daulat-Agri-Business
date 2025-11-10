import { ShoppingCart, Filter, CheckCircle, Package, Truck, Award } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: ShoppingCart,
      title: 'Procurement',
      description: 'Raw wheat is sourced directly from trusted local farmers and agricultural markets across Akola district. We maintain close relationships with farmers to ensure consistent quality and fair pricing.',
      details: ['Direct farmer partnerships', 'Quality assessment at source', 'Fair pricing practices']
    },
    {
      icon: Filter,
      title: 'Cleaning',
      description: 'The wheat undergoes thorough cleaning using advanced machinery to remove impurities, stones, dust, and foreign materials. This critical step ensures only clean grains proceed to the next stage.',
      details: ['Multi-stage cleaning process', 'Removal of impurities and stones', 'Dust and chaff separation']
    },
    {
      icon: CheckCircle,
      title: 'Grading',
      description: 'Cleaned wheat is carefully graded based on size, quality, and uniformity. Our grading process ensures consistent quality standards across all batches, meeting market expectations.',
      details: ['Size-based sorting', 'Quality inspection', 'Uniformity checks']
    },
    {
      icon: Package,
      title: 'Packaging',
      description: 'Graded wheat is professionally packaged into 30 kg packs using quality packaging materials. Each pack is sealed to maintain freshness and protect against contamination during storage and transport.',
      details: ['30 kg standard packs', 'Quality packaging material', 'Proper sealing and labeling']
    },
    {
      icon: Truck,
      title: 'Distribution',
      description: 'Packaged wheat is stored in proper conditions and distributed to markets efficiently. Our logistics ensure timely delivery while maintaining product quality from our facility to the end customer.',
      details: ['Proper storage conditions', 'Timely market delivery', 'Quality maintenance throughout']
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Throughout every step, we maintain strict quality control measures. Regular inspections and testing ensure that only premium quality wheat reaches the market under our name.',
      details: ['Continuous quality monitoring', 'Regular testing protocols', 'Compliance with standards']
    }
  ];

  return (
    <div className="bg-white">
      <div className="bg-gradient-to-r from-green-700 to-green-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Process</h1>
          <p className="text-xl text-green-100">
            From Farm to Market: A Journey of Quality
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Step-by-Step Processing
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our comprehensive processing system ensures that every grain of wheat meets the highest quality standards
            before reaching the market. Here's how we do it:
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="bg-white border-2 border-gray-100 rounded-lg p-6 md:p-8 hover:shadow-xl transition-shadow">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="mt-2 text-center">
                      <span className="inline-block bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
                        Step {index + 1}
                      </span>
                    </div>
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 text-lg mb-4">{step.description}</p>
                    <div className="bg-green-50 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-green-800 mb-2">Key Points:</h4>
                      <ul className="space-y-1">
                        {step.details.map((detail, idx) => (
                          <li key={idx} className="text-gray-700 flex items-start">
                            <span className="text-green-600 mr-2">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-br from-green-600 to-green-700 rounded-lg p-8 md:p-12 text-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              Our Processing Facility
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Modern Infrastructure</h3>
                <p className="text-green-50 mb-4">
                  Our processing unit at Chincholi (Rudrayani), Barshitakali, Akola is equipped with
                  state-of-the-art machinery for cleaning, grading, and packaging operations. The
                  facility is designed to handle large volumes while maintaining strict quality standards.
                </p>
                <ul className="space-y-2 text-green-50">
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    Advanced cleaning equipment
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    Automated grading systems
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    Professional packaging line
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    Proper storage facilities
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Quality Standards</h3>
                <p className="text-green-50 mb-4">
                  We adhere to stringent quality control measures at every stage of processing.
                  Our commitment to excellence ensures that customers receive only the finest
                  wheat products, consistently meeting market expectations.
                </p>
                <ul className="space-y-2 text-green-50">
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    Regular quality inspections
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    Trained quality control staff
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    Batch tracking system
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    Compliance with food safety standards
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Our Process Matters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">For Farmers</h3>
              <p className="text-gray-600">
                Fair pricing and reliable market access for their quality produce, building sustainable partnerships
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">For Customers</h3>
              <p className="text-gray-600">
                Consistent, premium quality wheat that meets all standards, delivered in convenient packaging
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">For Community</h3>
              <p className="text-gray-600">
                Supporting local agriculture and contributing to the economic growth of the region
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
