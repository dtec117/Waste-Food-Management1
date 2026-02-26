import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BsStars } from "react-icons/bs";
import { FaLongArrowAltRight } from "react-icons/fa";
import { Flame } from "lucide-react";

const services = [
    {
        title: "Fire Systems AMC",
        desc: "Annual maintenance contracts for all fire safety systems ensuring optimal performance.",
        img: "https://images.unsplash.com/photo-1581091012184-5c8e7f63f2a8?auto=format&fit=crop&w=600&q=80",
    },
    {
        title: "Fire Alarm Maintenance",
        desc: "Regular inspection and maintenance of fire alarm systems for reliable detection.",
        img: "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&w=600&q=80",
    },
    {
        title: "Fire Sprinkler Maintenance",
        desc: "Professional maintenance services for fire sprinkler systems.",
        img: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=600&q=80",
    },
    {
        title: "Fire Fighting Equipment",
        desc: "Supply and installation of high-quality fire fighting equipment.",
        img: "https://images.unsplash.com/photo-1593113598332-cd59a93e9f2d?auto=format&fit=crop&w=600&q=80",
    },
    {
        title: "Fire Pumps & Controllers",
        desc: "Installation and maintenance of fire pumps and control systems.",
        img: "https://images.unsplash.com/photo-1621264448270-6f4c5f9b5f9c?auto=format&fit=crop&w=600&q=80",
    },
    {
        title: "Fire Protection System",
        desc: "Complete fire protection solutions for buildings and facilities.",
        img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80",
    },
    {
        title: "Fire Doors",
        desc: "Supply and installation of certified fire-rated doors.",
        img: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80",
    },
    {
        title: "Fire Suppression System",
        desc: "Advanced fire suppression systems for various applications.",
        img: "https://images.unsplash.com/photo-1581093588401-22f6f6e0e4d9?auto=format&fit=crop&w=600&q=80",
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            //   delay: i * 0.08,
            ease: "easeOut",
        },
    }),
};

export default function OurServices() {
    return (
        <section className="bg-gray-50 
                        pb-14 sm:pb-16 md:pb-20 
                        px-4 sm:px-6 lg:px-16 xl:px-20">

            <div className="max-w-7xl mx-auto text-center">

                <div className="max-w-6xl mx-auto text-center relative z-10">

                    {/* Top Label */}
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <Flame className="text-red-500 w-5 h-5" />
                        <span className="text-red-500 text-xs sm:text-sm font-semibold tracking-widest uppercase">
                            Our Services
                        </span>
                    </div>

                    {/* Large Background Text */}
                    <h2 className="relative font-bold leading-tight">

                        {/* Faded Background Text */}
                        <span className="absolute inset-0 flex justify-center items-center 
                           text-4xl sm:text-6xl md:text-7xl lg:text-8xl 
                           font-extrabold text-gray-200 opacity-40 
                           pointer-events-none select-none">
                            Services We
                        </span>

                        {/* Main Visible Text */}
                        <span className="relative text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
                            Services We{" "}
                            <span className="text-purple-700">Offer</span>
                        </span>

                    </h2>

                    {/* Description */}
                    <p className="mt-6 max-w-2xl mx-auto 
                      text-sm sm:text-base md:text-lg 
                      text-gray-600 leading-relaxed">
                        Comprehensive fire safety and security solutions designed to protect your property and ensure compliance with safety regulations across Bangladesh.
                    </p>

                </div>
              

                {/* Responsive Grid */}
                <div className="grid 
                        grid-cols-1 
                        sm:grid-cols-2 
                        lg:grid-cols-3 
                        xl:grid-cols-4 
                        gap-6 sm:gap-8 mt-8">

                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            custom={index}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            className="group bg-white rounded-2xl 
                         shadow-md hover:shadow-2xl 
                         transition-all duration-300 
                         overflow-hidden 
                         hover:-translate-y-2"
                        >
                            {/* Image */}
                            <div className="h-44 sm:h-48 md:h-52 overflow-hidden cursor-pointer">
                                <img
                                    src={service.img}
                                    alt={service.title}
                                    className="w-full h-full object-cover 
                             group-hover:scale-110 
                             transition-transform duration-500"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-5 sm:p-6 text-left">
                                <h3 className="text-base sm:text-lg 
                               font-semibold text-gray-800 mb-2">
                                    {service.title}
                                </h3>

                                <p className="text-gray-500 
                              text-sm sm:text-sm 
                              leading-relaxed mb-4">
                                    {service.desc}
                                </p>

                                <button className="flex items-center gap-2 
                                   text-indigo-600 font-medium 
                                   text-sm 
                                   hover:gap-3 
                                   transition-all duration-300">
                                    Learn More
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* looking */}
                <div className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">

                        <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                            Can't find what you're looking for? We offer customized solutions for your specific needs.
                        </p>

                        <div className="flex justify-center mt-6">
                            <button className="flex items-center justify-center gap-2
                         bg-secondary hover:bg-indigo-700
                         text-white font-medium
                         px-6 py-2 rounded-lg
                         transition-all duration-300
                         hover:gap-3
                         w-full sm:w-auto">
                                Explore All Services
                                <FaLongArrowAltRight />
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}