import React from "react";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-indigo-700 to-purple-800 text-white py-24 md:py-32 mt-20 rounded-b-3xl overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="mb-8 transform transition-all duration-300 hover:scale-105">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">
            Welcome to My Personal Portfolio
          </h1>
          <p className="text-xl max-w-3xl mx-auto mb-8 drop-shadow-md">
            A respectful presentation of my personal information, values, and
            expectations for marriage. This website is intended for parents
            seeking a suitable match for their daughter.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-8">
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:bg-white/25">
            <p className="font-semibold">Sameer Gedam</p>
            <p className="text-sm">28 Years | MERN Stack Developer</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:bg-white/25">
            <p className="font-semibold">Location</p>
            <p className="text-sm">Chandrapur | Willing to Relocate</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:bg-white/25">
            <p className="font-semibold">Contact</p>
            <p className="text-sm">Girls & Parents can contact directly</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
