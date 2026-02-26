import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { CiDesktopMouse2 } from "react-icons/ci";

export default function Banner() {
  return (
    <section className="relative w-full min-h-screen bg-gray-900 overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{
          backgroundImage: "url('/your-image.jpg')" // replace with your image
        }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center 
                      max-w-7xl mx-auto min-h-screen
                      px-6 sm:px-8 md:px-12 lg:px-16
                      py-16 text-white">

        {/* Badges */}
        <div className="flex flex-wrap gap-3 mb-8">
          <span className="bg-gray-700/50 text-xs sm:text-sm px-4 sm:px-6 py-2 rounded-full hover:bg-gray-600/50 transition cursor-pointer">
            Government Certified
          </span>
          <span className="bg-gray-700/50 text-xs sm:text-sm px-4 sm:px-6 py-2 rounded-full hover:bg-gray-600/50 transition cursor-pointer">
            A+ Certified Company
          </span>
          <span className="bg-gray-700/50 text-xs sm:text-sm px-4 sm:px-6 py-2 rounded-full hover:bg-gray-600/50 transition cursor-pointer">
            ISO 9001:2015
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-bold leading-tight
                       text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
          Bangladesh's Leading <br />
          <span className="block mt-2
              text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl
              bg-gradient-to-r from-secondary to-primary
              bg-clip-text text-transparent">
            Fire Safety & Security
          </span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mt-4">
          Solutions Provider
        </p>

        {/* Subheading */}
        <p className="text-gray-200 mt-6 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed">
          Your trusted partner for comprehensive fire protection systems,
          equipment supply, installation, and maintenance services across Bangladesh.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button className="bg-secondary hover:bg-purple-700 
                             transition px-6 py-3 rounded-lg 
                              w-full sm:w-auto flex items-center gap-2">
            Get Free Consultation <FaArrowRight />
          </button>

          <button className="border border-white hover:bg-white 
                             hover:text-gray-900 transition 
                             px-6 py-3 rounded-lg 
                              w-full sm:w-auto ">
            Explore Our Services
          </button>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
                        gap-6 mt-14">

          {/* Card 1 */}
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl 
                          flex flex-col items-center text-center
                          transition-all duration-300
                          hover:bg-slate-700/50 cursor-pointer
                          hover:shadow-2xl hover:scale-105">
            <div className="text-3xl mb-3">⏱️</div>
            <h3 className="font-bold text-lg sm:text-xl mb-2">
              24/7 Support
            </h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              Always ready to assist you anytime.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl 
                          flex flex-col items-center text-center
                          transition-all duration-300
                          hover:bg-slate-700/50 cursor-pointer
                          hover:shadow-2xl hover:scale-105">
            <div className="text-3xl mb-3">🛡️</div>
            <h3 className="font-bold text-lg sm:text-xl mb-2">
              Certified Experts
            </h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              Trained & certified fire safety professionals.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl 
                          flex flex-col items-center text-center
                          transition-all duration-300
                          hover:bg-slate-700/50 cursor-pointer
                          hover:shadow-2xl hover:scale-105">
            <div className="text-3xl mb-3">✅</div>
            <h3 className="font-bold text-lg sm:text-xl mb-2">
              Quality Service
            </h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              100% satisfaction guaranteed on all services.
            </p>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 
                      text-gray-300 animate-bounce text-xl">
       <CiDesktopMouse2 />
      </div>
    </section>
  );
}