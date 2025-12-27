import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-800 to-purple-900 text-white py-12 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/20 to-purple-900/20"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4">Sameer Gedam</h3>
          <p className="text-lg mb-2">
            MERN Stack Developer | Buddhist | Family-oriented
          </p>
          <p className="text-indigo-200">Chandrapur, Maharashtra</p>
        </div>

        <div className="mb-8 p-6 bg-white/10 backdrop-blur-sm rounded-xl max-w-2xl mx-auto shadow-lg transform transition-all duration-300 hover:shadow-xl">
          <h4 className="text-xl font-bold mb-4">Quick Contact Info</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 p-4 rounded-lg shadow-inner transform transition-all duration-300 hover:scale-105">
              <p className="font-semibold">For Girls:</p>
              <p className="text-xl font-bold">9623921609</p>
              <p className="text-sm text-indigo-200">
                (Can contact me directly)
              </p>
            </div>
            <div className="bg-white/10 p-4 rounded-lg shadow-inner transform transition-all duration-300 hover:scale-105">
              <p className="font-semibold">For Parents:</p>
              <p className="text-xl font-bold">7888032562</p>
              <p className="text-sm text-indigo-200">(Same WhatsApp number)</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-indigo-200">
            You can message anytime - I'll reply early morning or late night due
            to work
          </p>
        </div>

        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Thank you for taking the time to review my portfolio. I look forward
          to the possibility of connecting with your family and finding a life
          partner who shares my values and vision for marriage.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {[
            { label: "Age", value: "28 Years", icon: "🎂" },
            { label: "Education", value: "BE + PGDM in IT", icon: "🎓" },
            { label: "Profession", value: "Software Developer", icon: "💼" },
            { label: "Religion", value: "Buddhist", icon: "🕉️" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-4 rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:bg-white/15"
            >
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="font-semibold">{item.label}</p>
              <p>{item.value}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-white/20 pt-6">
          <p className="text-gray-300">
            &copy; {new Date().getFullYear()} Sameer Gedam's Marriage Portfolio.
            All information provided is accurate and sincere.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Created with respect for traditional values and modern
            sensibilities.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
