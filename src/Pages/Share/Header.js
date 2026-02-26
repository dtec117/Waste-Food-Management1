import { FaPhoneAlt, FaRegEnvelope } from "react-icons/fa";

const Header = () => {
  return (
    <div className="bg-secondary text-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row 
                        items-center justify-between 
                        py-2 gap-2 md:gap-0">

          {/* Left Section */}
          <div className="flex flex-col sm:flex-row 
                          items-center md:items-start 
                          gap-2 sm:gap-6 
                          text-center md:text-left">

            {/* Phone */}
            <a
              href="tel:+88028811234"
              className="flex items-center gap-2 hover:text-yellow-300 transition"
            >
              <FaPhoneAlt className="bg-indigo-700 rounded-full p-1 w-5 h-5" />
              <span>+88 028811234</span>
            </a>

            {/* Email */}
            <a
              href="mailto:info@icelbd.com"
              className="flex items-center gap-2 hover:text-yellow-300 transition"
            >
              <FaRegEnvelope className="w-4 h-4" />
              <span className="break-all">info@icelbd.com</span>
            </a>

          </div>

          {/* Right Section */}
          <div className="flex items-center 
                          text-center md:text-right 
                          gap-2">

            <span className="animate-pulse text-yellow-400 text-base sm:text-lg">
              🔥
            </span>

            <span className="text-[11px] sm:text-xs md:text-sm">
              24/7 Emergency Service Available
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Header;