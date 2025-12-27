import React from "react";

const About = () => {
  const infoItems = [
    {
      icon: "🎓",
      title: "Education",
      details: [
        "BE in IT from SIT, Lonavala",
        "PGDM in IT from MITSDE, Pune",
        "Both from Savitribai Phule Pune University",
      ],
    },
    {
      icon: "💼",
      title: "Career",
      details: [
        "MERN Stack Developer",
        "2.5 years of experience",
        "Software Developer",
      ],
    },
    {
      icon: "❤️",
      title: "Interests",
      details: [
        "MMA & Basketball",
        "Reading Self-help Books",
        "Traveling & Movies",
      ],
    },
    {
      icon: "📍",
      title: "Location",
      details: ["Chandrapur, Maharashtra", "Willing to relocate for marriage"],
    },
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-indigo-800 mb-12 relative">
          About Me
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-10 mb-12">
          <div className="md:w-1/3">
            <div className="w-full flex flex-col items-center justify-center">
              {/* Dramatic Photo Container with Glowing Shadow */}
              <div className="relative w-full max-w-xs mb-6">
                {/* Glowing shadow behind photo */}
                <div className="absolute -inset-4 bg-gradient-to-r from-indigo-300 to-purple-300 rounded-2xl blur-lg opacity-50 animate-pulse-slow"></div>

                {/* Main photo container */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform transition-all duration-300 hover:scale-105 hover:shadow-3xl hover:border-indigo-100">
                  <img
                    src="/profile.jpg"
                    alt="Sameer Gedam - Passport Photo"
                    className="w-full h-auto"
                  />
                </div>
              </div>

              <div className="text-center mt-2">
                <p className="text-2xl font-bold text-gray-800 mb-1">
                  Sameer Gedam
                </p>
                <div className="inline-flex items-center gap-2 text-gray-600 mb-2">
                  <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                    28 Years
                  </span>
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                    MERN Developer
                  </span>
                </div>
                <p className="text-gray-500">Chandrapur, Maharashtra</p>
              </div>
            </div>
          </div>

          <div className="md:w-2/3">
            <h3 className="text-2xl font-bold text-indigo-700 mb-4">
              Introduction
            </h3>
            <p className="mb-4 text-lg">
              I am Sameer Gedam, a 28-year-old MERN Stack Developer from
              Chandrapur. I believe in building a life based on mutual respect,
              shared values, and a commitment to family principles.
            </p>
            <p className="mb-4 text-lg">
              I come from a family that values education, respect, and strong
              moral principles. I am seeking a life partner who shares these
              values and is ready to build a loving, respectful, and supportive
              family together.
            </p>
            <p className="text-lg">
              I believe in gender equality while respecting traditional family
              values. I do not believe in casual relationships and believe sex
              should only be within the context of marriage.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-indigo-50 to-white p-5 rounded-xl shadow-lg border border-indigo-100 transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <span className="text-white text-lg">💭</span>
                  </div>
                  <h4 className="font-bold text-indigo-700 text-lg">
                    My Approach
                  </h4>
                </div>
                <p className="text-sm text-gray-600">
                  I believe in genuine connections over superficial appearances.
                  While I've included one photo for reference, I value authentic
                  assessment through conversation and interaction.
                </p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-white p-5 rounded-xl shadow-lg border border-amber-100 transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
                    <span className="text-white text-lg">📱</span>
                  </div>
                  <h4 className="font-bold text-amber-700 text-lg">
                    Preferred Assessment
                  </h4>
                </div>
                <p className="text-sm text-gray-600">
                  Video calls or in-person meetings give the most accurate
                  impression. Let's connect genuinely to understand
                  compatibility, values, and personality.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoItems.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl shadow-lg border border-indigo-100 transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl hover:border-indigo-200 group"
            >
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-indigo-600 mb-3">
                {item.title}
              </h4>
              {item.details.map((detail, i) => (
                <p key={i} className="text-gray-600 mb-1">
                  {detail}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
