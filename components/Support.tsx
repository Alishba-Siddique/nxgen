'use client';
import React, { useState } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';

export default function Support() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, formType: 'support' }),
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          phone: '',
          email: '',
          message: '',
        });

        // Reset success message after 5 seconds
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setFormStatus('error');
    }
  };
  return (
    <>
      <header
        className="relative overflow-visible"
        style={{
          background: 'url(/images/bg-gradient.jpg) no-repeat center center',
          height: '140px',
        }}
      >
        <Navigation />
      </header>
      {/* Main Content */}
      <main className=" py-12 lg:py-16">
        {/* Customer Support Heading */}
        <h1 className="text-4xl lg:text-5xl font-bold text-center text-[#404040] mb-16 font-epilogue">
          Customer Support
        </h1>

        {/* Get Help Section */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-[25px] font-medium text-gray-900 mb-6">
            Get Help
          </h2>
          <p className="text-[20px]  font-bold text-gray-700 mb-8">
            Support for charging, billing, accounts, and station issues.
          </p>

          <div className="space-y-3 text-[20px] text-gray-600">
            <p>Support Center: [Insert URL]</p>
            <p>Email: [Insert Email]</p>
            <p>Phone: [Insert Phone]</p>
            <p>Hours: [Insert Hours]</p>
          </div>

          <p className="text-[20px] text-gray-600 mt-8">
            Safety First: If a station is unsafe, step away and contact local
            emergency services.
          </p>
        </div>

        {/* Get in Touch Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start bg-[#F6F6F6] rounded-2xl  shadow-lg  mt-20">
          {/* Left Side - Image */}
          <div className="relative h-[400px] lg:h-[650px]  overflow-hidden shadow-xl">
            <img
              src="/images/support.jpg"
              alt="Customer support representative"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Side - Form */}
          <div className=" px-8 lg:px-10 py-10 text-[#484848]">
            <h2 className="text-3xl font-medium  mb-4">Get In Touch</h2>
            <p className=" mb-8 text-bold">
              Drop us a message, and one of our experts will be in touch with
              you shortly
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* First Name */}
              <div className="relative">
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-3 bg-transparent text-gray-300 border-b border-[#C1C1C1] focus:outline-none focus:border-gray-400 transition"
                />
                {!formData.firstName && (
                  <span className="absolute left-0 top-3 text-gray-400 pointer-events-none select-none">
                    First Name <span className="text-red-500">*</span>
                  </span>
                )}
              </div>

              {/* Last Name */}
              <div className="relative">
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-3 bg-transparent text-gray-300 border-b border-[#C1C1C1] focus:outline-none focus:border-gray-400 transition"
                />
                {!formData.lastName && (
                  <span className="absolute left-0 top-3 text-gray-400 pointer-events-none select-none">
                    Last Name <span className="text-red-500">*</span>
                  </span>
                )}
              </div>

              {/* Phone Number */}
              <div className="relative">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-3 bg-transparent text-gray-300 border-b border-[#C1C1C1] focus:outline-none focus:border-gray-400 transition"
                />
                {!formData.phone && (
                  <span className="absolute left-0 top-3 text-gray-400 pointer-events-none select-none">
                    Phone Number <span className="text-red-500">*</span>
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-3 bg-transparent text-gray-300 border-b border-[#C1C1C1] focus:outline-none focus:border-gray-400 transition"
                />
                {!formData.email && (
                  <span className="absolute left-0 top-3 text-gray-400 pointer-events-none select-none">
                    Email <span className="text-red-500">*</span>
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-0 py-3 bg-transparent text-gray-300 border-b border-[#C1C1C1] focus:outline-none focus:border-gray-400 transition resize-none"
                />
                {!formData.message && (
                  <span className="absolute left-0 top-3 text-gray-400 pointer-events-none select-none">
                    Message <span className="text-red-500">*</span>
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="bg-[#4444DC] hover:bg-[#4444DC]/80 text-white px-20 py-4 rounded-full font-semibold text-base transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {formStatus === 'submitting' ? 'Sending...' : 'Send'}
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>

              {/* Status Messages */}
              {formStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 text-sm text-center">
                    Thank you! Your message has been sent successfully. We'll
                    get back to you soon.
                  </p>
                </div>
              )}

              {formStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 text-sm text-center">
                    Oops! Something went wrong. Please try again or contact us
                    directly.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
