import React from "react";
import { Helmet } from "react-helmet-async";
import { ShieldCheck, Award, Clock, Users } from "lucide-react";

export default function About() {
  return (
    <>
      {/* ===== SEO Helmet ===== */}
      <Helmet>
        <title>About Us | ICEL Bangladesh | Fire Safety & Security Experts</title>
        <meta
          name="description"
          content="ICEL Bangladesh is a leading fire safety and security solutions provider offering installation, maintenance and compliance services across Bangladesh."
        />
      </Helmet>

      <div className="w-full overflow-hidden">

        {/* ===== HERO HEADER ===== */}
        <section className="bg-secondary text-white py-14 sm:py-20 px-20 sm:px-8">
          <div className="max-w-7xl mx-auto px-20">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              About ICEL Bangladesh
            </h1>
            <p className="mt-3 text-sm sm:text-base text-gray-200">
              Your Trusted Fire Safety Partner Since 2010
            </p>
          </div>
        </section>

        {/* ===== ABOUT SECTION ===== */}
        <section className="bg-accent text-white py-16 sm:py-20 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

            {/* Text */}
            <div className="px-20">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 ">
                Leading <span className="text-secondary">Fire Safety</span> Company in Bangladesh
              </h2>

              <p className=" leading-relaxed mb-4 text-sm sm:text-base">
           ICEL Bangladesh is a Government Certified fire safety and security solutions provider, dedicated to protecting lives and property across Bangladesh. With over a decade of experience, we have established ourselves as the most trusted name in fire protection systems.
              </p>

              <p className=" leading-relaxed mb-6 text-sm sm:text-base">
               Our team of certified professionals specializes in the design, installation, and maintenance of comprehensive fire safety systems. We are committed to providing innovative solutions that meet international standards while addressing the unique needs of our local market.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="bg-secondary/10  px-4 py-2 rounded-md text-sm font-medium">
                  Government Certified
                </span>
                <span className="bg-primary/10 text-primary px-4 py-2 rounded-md text-sm font-medium">
                  ISO 9001:2015
                </span>
              </div>
            </div>

            {/* Images */}
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1581093458791-9d42f7bcd8f4?auto=format&fit=crop&w=600&q=80"
                alt="Smoke Detector"
                className="rounded-xl shadow-lg object-cover w-full h-48 sm:h-64"
              />
              <img
                src="https://images.unsplash.com/photo-1593113598332-cd59a93e9f2d?auto=format&fit=crop&w=600&q=80"
                alt="Fire Equipment"
                className="rounded-xl shadow-lg object-cover w-full h-48 sm:h-64"
              />
            </div>

          </div>
        </section>

        {/* ===== WHY CHOOSE US ===== */}
        <section className="bg-gray-900 text-white py-16 sm:py-20 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto text-center">

            <h2 className="text-2xl sm:text-3xl font-bold mb-12">
              Why Choose ICEL Bangladesh
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

              <div className="flex flex-col items-center text-center">
                <ShieldCheck className="text-secondary w-12 h-12 mb-4" />
                <h4 className="font-semibold mb-2">Expert Engineers</h4>
                <p className="text-gray-400 text-sm">
                  Certified and experienced fire safety professionals.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <Award className="text-secondary w-12 h-12 mb-4" />
                <h4 className="font-semibold mb-2">Certified Company</h4>
                <p className="text-gray-400 text-sm">
                  Fully compliant with national & international standards.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <Clock className="text-secondary w-12 h-12 mb-4" />
                <h4 className="font-semibold mb-2">24/7 Emergency Support</h4>
                <p className="text-gray-400 text-sm">
                  Immediate response for all emergency services.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <Users className="text-secondary w-12 h-12 mb-4" />
                <h4 className="font-semibold mb-2">Trusted Nationwide</h4>
                <p className="text-gray-400 text-sm">
                  Serving clients across Bangladesh with excellence.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ===== CERTIFICATIONS ===== */}
        <section className="bg-gray-50 py-16 sm:py-20 px-4 sm:px-8">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-10 text-gray-800">
              Certifications
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                "Bangladesh Fire Service",
                "ISO 9001:2015",
                "Civil Defense Approved",
                "Authorized Fire Company",
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
                >
                  <p className="text-gray-700 font-medium text-sm">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="bg-gradient-to-r from-secondary to-primary text-white py-14 sm:py-16 px-4 sm:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold mb-4">
            Ready to Secure Your Property?
          </h2>
          <p className="text-gray-200 mb-6 text-sm sm:text-base">
            Contact us today for professional fire safety solutions tailored to your needs.
          </p>
          <button className="bg-white text-primary hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition">
            Get Free Consultation
          </button>
        </section>

      </div>
      
    </>
  );
}