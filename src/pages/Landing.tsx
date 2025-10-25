import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Box, 
  Ruler, 
  FileText, 
  Palette, 
  Zap, 
  Shield, 
  Users, 
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react';

const Landing = () => {
  const features = [
    {
      icon: Ruler,
      title: 'Precision Measurements',
      description: 'Advanced measurement tools for accurate distance, area, and volume calculations directly on your construction plans.'
    },
    {
      icon: Box,
      title: '3D Visualization',
      description: 'Transform 2D plans into immersive 3D models with real-time rendering and interactive exploration.'
    },
    {
      icon: Palette,
      title: 'Finish Customization',
      description: 'Preview and select from thousands of materials, finishes, and fixtures with instant cost calculations.'
    },
    {
      icon: FileText,
      title: 'Smart Reports',
      description: 'Generate comprehensive reports with measurements, costs, and specifications in multiple formats.'
    },
    {
      icon: Zap,
      title: 'AI Assistant',
      description: 'Get intelligent assistance with plan analysis, measurements, and project recommendations.'
    },
    {
      icon: Shield,
      title: 'Secure Storage',
      description: 'Enterprise-grade security for your construction plans and project data with automated backups.'
    }
  ];

  const pricingPlans = [
    {
      name: 'Basic',
      price: '$29',
      description: 'Perfect for individual contractors and small projects',
      features: [
        'Up to 5 projects',
        'Basic measurements',
        '2D plan viewing',
        'PDF reports',
        'Email support'
      ]
    },
    {
      name: 'Pro',
      price: '$79',
      description: 'Ideal for growing businesses and medium projects',
      features: [
        'Up to 25 projects',
        'Advanced measurements',
        '3D visualization',
        'Custom reports',
        'Finish library access',
        'Priority support',
        'AI assistant'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$199',
      description: 'Complete solution for large organizations',
      features: [
        'Unlimited projects',
        'All measurement tools',
        'Advanced 3D features',
        'White-label reports',
        'Custom finish integration',
        'Dedicated support',
        'API access',
        'Team collaboration'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="relative z-50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
          <div className="flex lg:flex-1">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center">
                <Box className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">BuildScan</span>
            </Link>
          </div>
          <div className="flex lg:flex-1 lg:justify-end">
            <Link
              to="/login"
              className="text-sm font-semibold leading-6 text-white hover:text-amber-400 transition-colors duration-200"
            >
              Log in <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8">
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg"
            alt="Construction site with blueprints and tools"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-slate-900/80"></div>
        </div>

        {/* Hero Content with Image */}
        <div className="mx-auto max-w-4xl py-32 sm:py-48 lg:py-56">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl font-bold tracking-tight text-white sm:text-6xl bg-gradient-to-r from-white via-amber-200 to-orange-300 bg-clip-text text-transparent"
              >
                Transform Construction Plans into Interactive 3D Models
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-6 text-lg leading-8 text-slate-300"
              >
                BuildScan revolutionizes construction project management with precision measurements, 
                3D visualization, and AI-powered insights. Upload your plans and see them come to life.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-x-6 gap-y-4"
              >
                <Link
                  to="/login"
                  className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-4 text-lg font-semibold text-white shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="#features"
                  className="text-lg font-semibold leading-6 text-white hover:text-amber-400 transition-colors duration-200"
                >
                  Learn more <span aria-hidden="true">→</span>
                </a>
              </motion.div>
            </div>

            {/* Right Column - Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative">
                {/* Main Hero Image */}
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg"
                    alt="Construction blueprints and 3D visualization"
                    className="w-full h-80 sm:h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                </div>

                {/* Floating Feature Cards */}
                <div className="absolute -top-4 -left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl border border-slate-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <Ruler className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">Precision Measurements</div>
                      <div className="text-xs text-slate-600">±0.1% accuracy</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl border border-slate-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                      <Box className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">3D Visualization</div>
                      <div className="text-xs text-slate-600">Real-time rendering</div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-1/2 -left-6 transform -translate-y-1/2 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-xl border border-slate-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-900">AI Powered</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto max-w-7xl px-6 lg:px-8 pb-24"
        >
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">10K+</div>
              <div className="text-sm text-slate-300">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">99.9%</div>
              <div className="text-sm text-slate-300">Accuracy Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">500+</div>
              <div className="text-sm text-slate-300">Companies Trust Us</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-sm text-slate-300">Support Available</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Additional Hero Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                From 2D Plans to 3D Reality
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Upload your construction plans and watch them transform into interactive 3D models. 
                Our advanced algorithms automatically detect walls, rooms, and structural elements.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-slate-700">Automatic plan recognition and conversion</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-slate-700">Precise measurements with calibration tools</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-slate-700">Real-time collaboration and sharing</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-w-16 aspect-h-12 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg"
                  alt="3D construction model visualization"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Overlay UI Elements */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="text-sm font-medium text-slate-900">Live Measurements</div>
                <div className="text-xs text-slate-600">24.5 ft × 18.2 ft</div>
              </div>
              
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="text-sm font-medium text-slate-900">3D Model Ready</div>
                <div className="text-xs text-green-600">✓ Calibrated & Accurate</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technology Showcase */}
      <section className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Powered by Advanced Technology
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 text-lg text-slate-600"
            >
              Our cutting-edge platform combines AI, machine learning, and advanced rendering 
              to deliver unparalleled accuracy and performance.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg"
                  alt="AI-powered plan analysis"
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent rounded-xl"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-lg font-semibold">AI Plan Analysis</div>
                  <div className="text-sm opacity-90">Automatic detection & processing</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg"
                  alt="Real-time 3D rendering"
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent rounded-xl"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-lg font-semibold">Real-time Rendering</div>
                  <div className="text-sm opacity-90">Instant 3D model generation</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg"
                  alt="Cloud-based collaboration"
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent rounded-xl"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-lg font-semibold">Cloud Collaboration</div>
                  <div className="text-sm opacity-90">Secure & scalable platform</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to manage construction projects
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Our comprehensive platform brings together all the tools professionals need 
              for efficient construction project management.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-500">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    {feature.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Choose the perfect plan for your construction business. 
              All plans include a 14-day free trial.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 items-center gap-y-6 sm:mt-20 sm:gap-y-0 lg:max-w-4xl lg:grid-cols-3">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`rounded-3xl p-8 ring-1 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-slate-800 to-slate-900 ring-amber-500 relative scale-110 z-10'
                    : 'bg-slate-800/50 ring-slate-700 hover:ring-slate-600'
                } transition-all duration-300 hover:scale-105`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-current" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}
                <div className="flex items-center justify-between gap-x-4">
                  <h3 className="text-lg font-semibold leading-8 text-white">
                    {plan.name}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  {plan.description}
                </p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-white">
                    {plan.price}
                  </span>
                  <span className="text-sm font-semibold leading-6 text-slate-300">
                    /month
                  </span>
                </p>
                <ul className="mt-8 space-y-3 text-sm leading-6 text-slate-300">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-x-3">
                      <CheckCircle className="h-6 w-5 flex-none text-amber-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/login"
                  className={`mt-8 block rounded-lg px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-all duration-200 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-lg transform hover:scale-105'
                      : 'bg-slate-700 text-white hover:bg-slate-600'
                  }`}
                >
                  Start free trial
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-amber-500 to-orange-500">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to transform your construction workflow?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/90">
              Join thousands of construction professionals who trust BuildScan 
              for their project management needs.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                to="/login"
                className="rounded-xl bg-white px-8 py-4 text-lg font-semibold text-amber-600 shadow-2xl hover:bg-slate-50 transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                <Box className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">BuildScan</span>
            </div>
            <p className="text-slate-400 text-sm">
              © 2024 BuildScan. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;