import { Zap, ShieldCheck, Bell } from "lucide-react";

const Services = ({ onItemClick }) => {
  const handleClick = () => {
    if (onItemClick) onItemClick(); // Close dropdown when item clicked
  };

  return (
    <div className="absolute lg:left-1/2 lg:-translate-x-1/2 mt-0 bg-white shadow-lg rounded-xl py-6 px-6 w-full lg:w-[900px] z-50 border-t-4 border-indigo-500 lg:border-t-4 overflow-auto max-h-[400px] lg:max-h-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Column 1 */}
        <div>
          <h3 className="flex items-center gap-2 font-semibold text-gray-800 mb-2">
            <Zap size={18} /> Fire Suppression Systems
          </h3>
          <p className="text-sm text-gray-500 mb-3">
            Advanced fire suppression technologies
          </p>
          <ul className="space-y-1 text-gray-600 text-sm">
            {[
              "FM-200 Fire Suppression",
              "Novec 1230 System",
              "CO2 Fire Suppression",
              "Foam Fire Suppression",
              "Kitchen Hood Suppression",
              "Inert Gas System",
              "Aerosol System",
            ].map((item) => (
              <li
                key={item}
                className="hover:text-red-500 cursor-pointer"
                onClick={handleClick}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="flex items-center gap-2 font-semibold text-gray-800 mb-2">
            <ShieldCheck size={18} /> Fire Fighting Equipment
          </h3>
          <p className="text-sm text-gray-500 mb-3">
            Essential fire fighting tools & equipment
          </p>
          <ul className="space-y-1 text-gray-600 text-sm">
            {[
              "Fire Extinguishers",
              "CO2 Extinguisher",
              "DCP Extinguisher",
              "Fire Blanket",
              "Fire Hydrants",
              "Fire Pump System",
              "Fire Hose Reel",
            ].map((item) => (
              <li
                key={item}
                className="hover:text-red-500 cursor-pointer"
                onClick={handleClick}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="flex items-center gap-2 font-semibold text-gray-800 mb-2">
            <Bell size={18} /> Fire Detection & Alarm
          </h3>
          <p className="text-sm text-gray-500 mb-3">
            Early warning detection systems
          </p>
          <ul className="space-y-1 text-gray-600 text-sm">
            {[
              "Fire Alarm System",
              "Smoke Detectors",
              "Manual Call Points",
              "Fire Alarm Bell",
              "Panel Repairing",
              "VESDA System",
            ].map((item) => (
              <li
                key={item}
                className="hover:text-red-500 cursor-pointer"
                onClick={handleClick}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Services;
