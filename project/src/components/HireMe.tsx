import { useState } from 'react';
import { CheckCircle, Clock, MessageSquare, Shield, ArrowRight, Zap } from 'lucide-react';
import { supabase } from '../lib/supabase';

function HireMe() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    budget: '',
    timeline: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const { error } = await supabase.from('hire_requests').insert([
        {
          name: formData.name,
          email: formData.email,
          service: formData.service,
          budget: formData.budget,
          timeline: formData.timeline,
          message: formData.message,
        },
      ]);

      if (error) throw error;

      setStatus('success');
      setFormData({
        name: '',
        email: '',
        service: '',
        budget: '',
        timeline: '',
        message: '',
      });
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to send request. Please try again or email me directly at gtaousanis@gmail.com');
      console.error('Error submitting hire request:', error);
    }
  };

  const services = [
    {
      name: 'Website Development',
      price: '€425 - €1,275',
      description: 'Perfect for businesses needing a professional online presence',
      features: [
        'Responsive design',
        'SEO optimization',
        'Contact forms',
        'Fast loading',
        '2-4 week delivery',
      ],
      popular: false,
    },
    {
      name: 'E-commerce Store',
      price: '€1,020 - €2,550',
      description: 'Complete online store with payment processing',
      features: [
        'Product catalog',
        'Shopping cart',
        'Payment integration',
        'Admin dashboard',
        '4-6 week delivery',
      ],
      popular: true,
    },
    {
      name: 'Web Application',
      price: '€1,700+',
      description: 'Custom solutions tailored to your needs',
      features: [
        'Custom features',
        'Database integration',
        'User authentication',
        'API development',
        'Flexible timeline',
      ],
      popular: false,
    },
  ];

  const benefits = [
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: 'Fast Delivery',
      description: 'Most projects delivered in 2-6 weeks',
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-blue-600" />,
      title: 'Clear Communication',
      description: 'Regular updates throughout the project',
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: 'Quality Guaranteed',
      description: 'Clean code and thorough testing',
    },
    {
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      title: 'Post-Launch Support',
      description: 'Ongoing maintenance available',
    },
  ];

  const faqs = [
    {
      question: 'How long does a typical project take?',
      answer: 'Website development: 2-4 weeks, E-commerce: 4-6 weeks, Web applications: 6-12 weeks depending on complexity.',
    },
    {
      question: 'Do you provide hosting and domain setup?',
      answer: 'Yes! I can guide you through hosting setup or handle it for you. Hosting costs are separate from development fees.',
    },
    {
      question: 'What if I need changes after launch?',
      answer: 'All projects include a revision period. For ongoing updates, I offer hourly support at €21-34/hour or monthly maintenance packages.',
    },
    {
      question: 'Do you work with clients outside Greece?',
      answer: 'Absolutely! I work with clients worldwide. All communication happens online via email, video calls, and project management tools.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'I accept bank transfers, PayPal, and other major payment methods. Typically, 50% upfront and 50% upon completion.',
    },
    {
      question: 'Can you maintain my existing website?',
      answer: 'Yes! I offer maintenance services for existing websites, including updates, bug fixes, and feature additions.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Let's Build Your Next Web Project Together
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Professional web development services with transparent pricing and fast delivery
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const element = document.getElementById('hire-form');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300 flex items-center justify-center gap-2"
              >
                Start Your Project <ArrowRight size={20} />
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('services');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors duration-300"
              >
                View Services
              </button>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div>
                <div className="text-3xl font-bold">5+</div>
                <div className="text-blue-200">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold">50+</div>
                <div className="text-blue-200">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold">98%</div>
                <div className="text-blue-200">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Work With Me?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              I focus on delivering high-quality results that help your business grow
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="flex justify-center mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Services & Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transparent pricing with no hidden fees. Choose the package that fits your needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`relative bg-white border-2 ${
                  service.popular ? 'border-blue-600 shadow-xl scale-105' : 'border-gray-200 shadow-lg'
                } rounded-xl p-8 hover:shadow-2xl transition-all duration-300`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-3xl font-bold text-blue-600 mb-4">{service.price}</p>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => {
                    const element = document.getElementById('hire-form');
                    const serviceField = document.getElementById('service-select') as HTMLSelectElement;
                    if (element && serviceField) {
                      serviceField.value = service.name;
                      setFormData({ ...formData, service: service.name });
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors duration-300 ${
                    service.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 mb-4">
              Need something custom? Hourly consulting available at €21-34/hour
            </p>
          </div>
        </div>
      </section>

      <section id="hire-form" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-600">
              Fill out the form below and I'll get back to you within 24 hours
            </p>
          </div>

          {status === 'success' ? (
            <div className="bg-green-50 border-2 border-green-500 rounded-xl p-8 text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Received!</h3>
              <p className="text-gray-700 mb-4">
                Thank you for your interest! I'll review your request and get back to you within 24 hours.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="text-blue-600 font-semibold hover:text-blue-700"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="service-select" className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Needed *
                  </label>
                  <select
                    id="service-select"
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  >
                    <option value="">Select a service</option>
                    <option value="Website Development">Website Development</option>
                    <option value="E-commerce Store">E-commerce Store</option>
                    <option value="Web Application">Web Application</option>
                    <option value="Hourly Consulting">Hourly Consulting</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 mb-2">
                    Budget Range *
                  </label>
                  <select
                    id="budget"
                    required
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  >
                    <option value="">Select budget range</option>
                    <option value="€400-€800">€400-€800</option>
                    <option value="€800-€1,500">€800-€1,500</option>
                    <option value="€1,500-€3,000">€1,500-€3,000</option>
                    <option value="€3,000+">€3,000+</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="timeline" className="block text-sm font-semibold text-gray-700 mb-2">
                  Desired Timeline *
                </label>
                <select
                  id="timeline"
                  required
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                >
                  <option value="">Select timeline</option>
                  <option value="ASAP (1-2 weeks)">ASAP (1-2 weeks)</option>
                  <option value="Within a month">Within a month</option>
                  <option value="1-3 months">1-3 months</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Project Details *
                </label>
                <textarea
                  id="message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  placeholder="Tell me about your project, goals, and any specific requirements..."
                />
              </div>

              {status === 'error' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Sending...' : 'Send Request'}
              </button>

              <p className="text-center text-gray-600 mt-4 text-sm">
                Or email me directly at{' '}
                <a href="mailto:gtaousanis@gmail.com" className="text-blue-600 hover:text-blue-700 font-semibold">
                  gtaousanis@gmail.com
                </a>
              </p>
            </form>
          )}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's Turn Your Ideas Into Reality
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Ready to start your project? Get in touch today and let's discuss how I can help.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('hire-form');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300 inline-flex items-center gap-2"
          >
            Get Started Now <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default HireMe;
