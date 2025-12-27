import React from "react";

const FamilyBackground = () => {
  const familyDetails = [
    {
      title: "Father",
      description:
        "Retired Government Officer. Started as school teacher, retired as Extension Officer in Zilla Parishad, Maharashtra Government.",
      status: "Living",
      icon: "👨",
    },
    {
      title: "Mother",
      description: "Was a homemaker. Passed away 2 years ago due to cancer.",
      status: "Deceased",
      icon: "👩",
    },
    {
      title: "Sibling",
      description:
        "1 younger brother - Doctor (MBBS), currently completing internship.",
      status: "Living",
      icon: "👨‍⚕️",
    },
    {
      title: "Family Religion",
      description: "Buddhist family with modern yet cultural values.",
      status: "Active",
      icon: "🕉️",
    },
    {
      title: "Family Values",
      description:
        "Perfect blend of modern and cultural. Believe in gender equality, strong family bonds, and traditional values.",
      status: "Core",
      icon: "💖",
    },
    {
      title: "Relationship Values",
      description:
        "Do not believe in open relationships, hookups, or casual dating. Believe in committed relationships only within marriage.",
      status: "Principle",
      icon: "💍",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Living":
        return "from-green-50 to-green-100 text-green-700 border-green-200";
      case "Deceased":
        return "from-gray-50 to-gray-100 text-gray-700 border-gray-200";
      case "Active":
        return "from-blue-50 to-blue-100 text-blue-700 border-blue-200";
      case "Core":
        return "from-purple-50 to-purple-100 text-purple-700 border-purple-200";
      case "Principle":
        return "from-amber-50 to-amber-100 text-amber-700 border-amber-200";
      default:
        return "from-gray-50 to-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <section
      id="family"
      className="py-16 bg-gradient-to-b from-white to-indigo-50"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-indigo-800 mb-12 relative">
          Family Background & Values
        </h2>

        <div className="bg-gradient-to-br from-white to-indigo-50 p-10 rounded-2xl shadow-2xl transform transition-all duration-300 hover:shadow-3xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-indigo-100 to-purple-100 px-8 py-4 rounded-full shadow-lg">
              <span className="text-3xl">🏡</span>
              <div>
                <h3 className="text-xl font-bold text-indigo-700">
                  Respected, Educated Family
                </h3>
                <p className="text-sm text-indigo-600">
                  Strong moral principles, education, and cultural traditions
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {familyDetails.map((detail, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${getStatusColor(
                  detail.status
                )} p-6 rounded-xl shadow-lg border transform transition-all duration-300 hover:scale-105 hover:shadow-xl`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl transform hover:scale-110 transition-transform duration-300">
                      {detail.icon}
                    </div>
                    <h4 className="text-xl font-bold">{detail.title}</h4>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/70 shadow-sm">
                    {detail.status}
                  </span>
                </div>
                <p className="text-gray-600">{detail.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-xl border-l-4 border-amber-500 shadow-lg transform transition-all duration-300 hover:shadow-xl">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-100 to-purple-100 px-6 py-3 rounded-full shadow-lg">
                <span className="text-2xl">📢</span>
                <h3 className="text-xl font-bold text-indigo-700">
                  Message to Prospective Families
                </h3>
              </div>
            </div>
            <div className="space-y-6 text-gray-700">
              <div className="bg-white/70 p-5 rounded-xl shadow-sm">
                <p className="text-center font-medium">
                  <span className="font-bold text-rose-600">
                    Regarding Dowry:
                  </span>{" "}
                  I am completely against the dowry system. I believe in
                  equality and expect no dowry at all.
                </p>
              </div>
              <div className="bg-white/70 p-5 rounded-xl shadow-sm">
                <p className="text-center font-medium">
                  <span className="font-bold text-emerald-600">
                    Regarding Property:
                  </span>{" "}
                  I believe in equal property rights for women. My wife can
                  expect equality when family properties are divided.
                </p>
              </div>
              <p className="text-center font-bold text-indigo-700 bg-white/50 p-4 rounded-lg shadow-inner">
                My family is supportive of my search for a life partner and
                welcomes connections with families who share similar values of
                respect, commitment, and family unity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyBackground;
