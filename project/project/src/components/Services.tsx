import { Code, ShoppingCart, Layers, Clock } from 'lucide-react';

function Services() {
  const services = [
    {
      icon: <Code className="w-12 h-12 text-blue-600" />,
      title: 'Website Development',
      price: '€425 - €1,275',
      features: [
        'Modern responsive design',
        'Mobile-optimized',
        'Contact forms & integrations',
        'SEO optimization',
        '2-4 week delivery'
      ]
    },
    {
      icon: <ShoppingCart className="w-12 h-12 text-blue-600" />,
      title: 'E-commerce Store',
      price: '€1,020 - €2,550',
      features: [
        'Product catalog & management',
        'Shopping cart & checkout',
        'Payment integration',
        'Admin dashboard',
        '4-6 week delivery'
      ]
    },
    {
      icon: <Layers className="w-12 h-12 text-blue-600" />,
      title: 'Web Application',
      price: '€1,700 - €5,100+',
      features: [
        'Custom features & functionality',
        'Database integration',
        'User authentication',
        'API development',
        'Ongoing support available'
      ]
    },
    {
      icon: <Clock className="w-12 h-12 text-blue-600" />,
      title: 'Hourly Rate',
      price: '€21 - €34/hour',
      features: [
        'Website maintenance',
        'Small updates & fixes',
        'Technical consulting',
        'Performance optimization',
        'Flexible scheduling'
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Services & Pricing</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transparent pricing for professional web development services.
            All projects include modern design, clean code, and ongoing support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-3xl font-bold text-blue-600 mb-6">
                {service.price}
              </p>
              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-gray-600 mb-6">
            Not sure which service fits your needs? Let's discuss your project.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
          >
            Get a Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}

export default Services;
