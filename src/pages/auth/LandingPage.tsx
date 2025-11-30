import { ArrowRight, Check, Shield, Zap, Users, BarChart3, FileCheck, Globe, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { toast } from 'sonner';

const LandingPage = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/xzzknqwo', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        toast.success('Message sent successfully! We will get back to you soon.');
        form.reset();
      } else {
        toast.error('Failed to send message. Please try again.');
      }
    } catch {
      toast.error('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };
  const features = [
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "Bank-grade security with full compliance to auditing standards and regulations."
    },
    {
      icon: Zap,
      title: "Automated Workflows",
      description: "Streamline your audit process with intelligent automation and digital workflows."
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Real-time collaboration tools for audit teams, clients, and stakeholders."
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Comprehensive reporting and analytics to track audit progress and insights."
    },
    {
      icon: FileCheck,
      title: "Digital Documentation",
      description: "Paperless audit trails with digital signatures and document management."
    },
    {
      icon: Globe,
      title: "Cloud-Based Platform",
      description: "Access your audit workspace anywhere, anytime with our secure cloud platform."
    }
  ];

  const benefits = [
    "Reduce audit time by up to 60%",
    "Eliminate paper-based processes",
    "Real-time progress tracking",
    "Automated compliance checks",
    "Seamless client collaboration",
    "Advanced risk assessment tools"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-none shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              {/* Custom Logo */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-[#103a63] to-[#1a5080] rounded-lg shadow-md">
                  <svg className="w-6 h-6 text-[#FFEA39]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-xl font-bold text-[#103a63] leading-none tracking-tight">Audit Tool</h1>
                  <p className="text-sm font-semibold text-[#FFEA39] bg-[#103a63] px-2 py-0.5 rounded inline-block mt-1">for SMPs</p>
                </div>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
               <a href="#home" className="text-gray-700 hover:text-[#103a63] transition-colors text-sm xl:text-base">Home</a>
              <a href="#features" className="text-gray-700 hover:text-[#103a63] transition-colors text-sm xl:text-base">Features</a>
              <a href="#contact" className="text-gray-700 hover:text-[#103a63] transition-colors text-sm xl:text-base">Contact</a>
              <Button variant="outline" className="border-[#103a63] text-[#103a63] hover:bg-[#FFEA39] hover:text-white text-sm px-4 py-2">
                Schedule Demo
              </Button>
              <Button 
                className="bg-[#103a63] hover:bg-[#103a63]/90 text-white text-sm px-4 py-2"
                onClick={() => navigate('/auth/login')}
              >
                Login
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-2">
              <Button 
                className="bg-[#103a63] hover:bg-[#103a63]/90 text-white text-sm px-3 py-2"
                onClick={() => navigate('/auth/login')}
              >
                Login
              </Button>
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-md text-gray-700 hover:text-[#103a63] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#103a63]"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 py-4">
              <div className="flex flex-col space-y-4">
                  <a 
                  href="#home" 
                  className="text-gray-700 hover:text-[#103a63] transition-colors py-2 text-base"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </a>
                <a 
                  href="#features" 
                  className="text-gray-700 hover:text-[#103a63] transition-colors py-2 text-base"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Features
                </a>
                <a 
                  href="#contact" 
                  className="text-gray-700 hover:text-[#103a63] transition-colors py-2 text-base"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact
                </a>
                <div className="pt-4 border-t border-gray-200">
                  <Button 

                    className="w-full md:w-auto border-[#103a63] text-[#103a63] hover:bg-[#103a63] hover:text-white mb-3"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Schedule Demo
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id='home' className="relative py-12 sm:py-16 lg:py-20 xl:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 lg:space-y-8">
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                  Transform Your
                  <span className="text-[#103a63] block">
                    Audit Practice Today
                  </span>
                </h1>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                  Streamline audits, enhance compliance, and deliver exceptional results with our intelligent digital platform designed for modern accounting firms.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button 
                  size="lg" 
                  className="bg-[#103a63] hover:bg-[#103a63]/90 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg w-full sm:w-auto"
                >
                   Watch Demo
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Button>
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0">
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl p-6 sm:p-8 lg:p-10 border-2 border-gray-100">
                <div className="space-y-6">
                  {/* Header */}
                  <div className="text-center pb-4 border-b-2 border-gray-100">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#103a63] mb-2">
                      Your Audit Workflow
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Streamlined process from start to finish
                    </p>
                  </div>

                  {/* Workflow Steps */}
                  <div className="space-y-4">
                    {/* Step 1 */}
                    <div className="relative pl-8 sm:pl-10">
                      <div className="absolute left-0 top-0 w-6 h-6 sm:w-8 sm:h-8 bg-[#103a63] rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                        1
                      </div>
                      <div className="bg-blue-50 rounded-lg p-3 sm:p-4">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-[#103a63] text-sm sm:text-base">Planning</h4>
                          <FileCheck className="h-4 w-4 sm:h-5 sm:w-5 text-[#103a63]" />
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600">
                          Define scope & objectives
                        </p>
                      </div>
                      {/* Connecting Line */}
                      <div className="absolute left-3 sm:left-4 top-8 sm:top-10 w-0.5 h-4 bg-gray-300"></div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative pl-8 sm:pl-10">
                      <div className="absolute left-0 top-0 w-6 h-6 sm:w-8 sm:h-8 bg-[#103a63] rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                        2
                      </div>
                      <div className="bg-green-50 rounded-lg p-3 sm:p-4">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-green-800 text-sm sm:text-base">Fieldwork</h4>
                          <Users className="h-4 w-4 sm:h-5 sm:w-5 text-green-700" />
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600">
                          Evidence gathering & testing
                        </p>
                      </div>
                      {/* Connecting Line */}
                      <div className="absolute left-3 sm:left-4 top-8 sm:top-10 w-0.5 h-4 bg-gray-300"></div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative pl-8 sm:pl-10">
                      <div className="absolute left-0 top-0 w-6 h-6 sm:w-8 sm:h-8 bg-[#103a63] rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                        3
                      </div>
                      <div className="bg-yellow-50 rounded-lg p-3 sm:p-4">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-yellow-800 text-sm sm:text-base">Review</h4>
                          <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-700" />
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600">
                          Quality assurance & validation
                        </p>
                      </div>
                      {/* Connecting Line */}
                      <div className="absolute left-3 sm:left-4 top-8 sm:top-10 w-0.5 h-4 bg-gray-300"></div>
                    </div>

                    {/* Step 4 */}
                    <div className="relative pl-8 sm:pl-10">
                      <div className="absolute left-0 top-0 w-6 h-6 sm:w-8 sm:h-8 bg-[#FFEA39] rounded-full flex items-center justify-center text-[#103a63] font-bold text-xs sm:text-sm border-2 border-[#103a63]">
                        4
                      </div>
                      <div className="bg-gradient-to-r from-[#103a63] to-[#1a5080] rounded-lg p-3 sm:p-4 text-white">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-sm sm:text-base">Reporting</h4>
                          <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5" />
                        </div>
                        <p className="text-xs sm:text-sm text-blue-100">
                          Final report & recommendations
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Stats */}
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t-2 border-gray-100">
                    <div className="text-center">
                      <div className="text-xl sm:text-2xl font-bold text-[#103a63]">60%</div>
                      <div className="text-xs text-gray-600">Time Saved</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl sm:text-2xl font-bold text-green-600">100%</div>
                      <div className="text-xs text-gray-600">Digital</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl sm:text-2xl font-bold text-blue-600">24/7</div>
                      <div className="text-xs text-gray-600">Access</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
              One-stop Solution for
              <span className="text-[#103a63] block sm:inline"> Auditors & Accountants</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive tools and features designed to modernize your audit practice
              and deliver superior results for your clients.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-4 sm:p-6 text-center space-y-3 sm:space-y-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#103a63]/10 rounded-full flex items-center justify-center mx-auto">
                    <feature.icon className="h-6 w-6 sm:h-8 sm:w-8 text-[#103a63]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 lg:space-y-8">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                  Work Smarter with Our
                  <span className="text-[#103a63] block">Mobile Auditing Platform</span>
                </h2>
                <p className="text-base sm:text-lg text-gray-600">
                  Less paperwork, more insights. Our platform helps you focus on what really matters
                  while automating routine tasks and ensuring compliance.
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Check className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0">
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl p-4 sm:p-6 lg:p-8">
                <div className="space-y-4 sm:space-y-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900">Audit Progress Report</h3>
                  
                  <div className="space-y-3 sm:space-y-4">
                    <div>
                      <div className="flex justify-between text-xs sm:text-sm mb-2">
                        <span>Financial Controls</span>
                        <span className="text-green-600">85%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-xs sm:text-sm mb-2">
                        <span>Risk Assessment</span>
                        <span className="text-blue-600">72%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-xs sm:text-sm mb-2">
                        <span>Documentation</span>
                        <span className="text-orange-600">58%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-orange-500 h-2 rounded-full" style={{ width: '58%' }}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                    <div className="text-xs sm:text-sm text-gray-600 mb-2">Next Steps:</div>
                    <ul className="text-xs sm:text-sm space-y-1">
                      <li>• Complete client interviews</li>
                      <li>• Review internal controls</li>
                      <li>• Finalize audit documentation</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
              Get in Touch
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to transform your audit practice? Contact our team to learn more about how we can help streamline your workflows.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#103a63]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#103a63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Address</h4>
                      <p className="text-gray-600 mt-1">ICPAU Headquarters<br />Plot 42 Bukoto Street<br />Kampala, Uganda</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#103a63]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#103a63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Phone</h4>
                      <p className="text-gray-600 mt-1">+256 414 540 125<br />+256 781 540 125</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#103a63]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#103a63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Email</h4>
                      <p className="text-gray-600 mt-1">support@icpau.co.ug<br />info@icpau.co.ug</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#103a63]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#103a63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Business Hours</h4>
                      <p className="text-gray-600 mt-1">Monday - Friday: 8:00 AM - 5:00 PM<br />Saturday: 9:00 AM - 1:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103a63] focus:border-transparent"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103a63] focus:border-transparent"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103a63] focus:border-transparent"
                    placeholder="john.doe@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103a63] focus:border-transparent"
                    placeholder="Your Company Name"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103a63] focus:border-transparent"
                  >
                    <option>General Inquiry</option>
                    <option>Product Demo</option>
                    <option>Technical Support</option>
                    <option>Partnership</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103a63] focus:border-transparent"
                    placeholder="Tell us about your audit practice and how we can help..."
                  ></textarea>
                </div>

                <Button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#103a63] hover:bg-[#103a63]/90 text-white py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#103a63]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6 sm:space-y-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              Ready to Transform Your Audit Practice?
            </h2>
            <p className="text-lg sm:text-xl text-blue-100">
              Join hundreds of audit firms who trust our platform to deliver exceptional results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-[#FFEA39] text-[#103a63] hover:bg-[#FFEA39]/90 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg w-full sm:w-auto"
              >
               Schedule a Demo
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
      
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="space-y-4 col-span-1 sm:col-span-2 lg:col-span-1">
              {/* Custom Logo for Footer */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-[#FFEA39] to-yellow-300 rounded-lg shadow-md">
                  <svg className="w-6 h-6 text-[#103a63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white leading-none tracking-tight">Audit Tool</h1>
                  <p className="text-sm font-semibold text-[#103a63] bg-[#FFEA39] px-2 py-0.5 rounded inline-block mt-1">for SMPs</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm sm:text-base">
                Leading audit digitization platform for modern accounting practices.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Product</h3>
              <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Company</h3>
              <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Support</h3>
              <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Training</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-gray-400 text-xs sm:text-sm">
            <p>&copy; {new Date().getFullYear()} ICPAU Audit tool. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;