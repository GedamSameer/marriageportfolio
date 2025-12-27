import React from "react";

const PartnerExpectations = () => {
  const expectations = [
    {
      icon: "📏",
      title: "Height Preference",
      description:
        "5'3\" to 5'5\" (preferred), but flexible based on other qualities",
      importance: "medium",
    },
    {
      icon: "⚖️",
      title: "Weight & Body Type",
      description:
        "Around 60kg, Athletic or slightly plump okay. BMI should not exceed average range.",
      importance: "medium",
    },
    {
      icon: "👁️",
      title: "Eye & Hair Color",
      description:
        "No preference for colors. Prefer natural hair without excessive artificial coloring.",
      importance: "low",
    },
    {
      icon: "❤️",
      title: "Health & Fitness",
      description:
        "Regular exercise important. Perfect figure not required, but healthy lifestyle is essential.",
      importance: "high",
    },
    {
      icon: "🚭",
      title: "Health Habits",
      description: "NO smoking or drinking. This is non-negotiable.",
      importance: "high",
    },
    {
      icon: "🎓",
      title: "Education",
      description:
        "No degree requirements. Good behavior, manners, etiquette, and problem-solving skills are more important.",
      importance: "medium",
    },
    {
      icon: "💼",
      title: "Career",
      description:
        "Any career okay, but family should be priority. Should be reasonable in spending if not earning.",
      importance: "medium",
    },
    {
      icon: "🕉️",
      title: "Religion",
      description:
        "Any religion accepted, but must respect my Buddhist beliefs without trying to impose theirs.",
      importance: "high",
    },
  ];

  const characterExpectations = [
    "Loyalty and commitment",
    "Family-oriented mindset",
    "Good communication with respect",
    "Willingness to learn new skills",
    "Ability to cook (especially during emergencies)",
    "Financial responsibility",
  ];

  const getImportanceColor = (level) => {
    switch (level) {
      case "high":
        return "from-red-50 to-red-100 border-red-200";
      case "medium":
        return "from-yellow-50 to-yellow-100 border-yellow-200";
      case "low":
        return "from-green-50 to-green-100 border-green-200";
      default:
        return "from-blue-50 to-blue-100 border-blue-200";
    }
  };

  const getImportanceTextColor = (level) => {
    switch (level) {
      case "high":
        return "text-red-700";
      case "medium":
        return "text-yellow-700";
      case "low":
        return "text-green-700";
      default:
        return "text-blue-700";
    }
  };

  return (
    <section id="partner-expectations" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-indigo-800 mb-12 relative">
          Expectations for My Partner
        </h2>

        <div className="bg-gradient-to-br from-white to-indigo-50 p-8 rounded-2xl shadow-2xl transform transition-all duration-300 hover:shadow-3xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-pink-100 to-rose-100 px-8 py-4 rounded-full shadow-lg">
              <span className="text-3xl">💝</span>
              <div>
                <h3 className="text-xl font-bold text-rose-700">
                  Character & Values First
                </h3>
                <p className="text-sm text-rose-600">
                  Physical preferences are flexible for the right person
                </p>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-100 to-indigo-100 px-6 py-3 rounded-full shadow-lg">
                <span className="text-2xl">👤</span>
                <h3 className="text-xl font-bold text-purple-700">
                  Physical Attributes
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {expectations.map((exp, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${getImportanceColor(
                    exp.importance
                  )} p-6 rounded-xl border-l-4 border-amber-500 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-2xl transform hover:scale-110 transition-transform duration-300">
                      {exp.icon}
                    </div>
                    <h4 className="text-xl font-bold">{exp.title}</h4>
                  </div>
                  <p className="mb-4 text-gray-600">{exp.description}</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${
                      exp.importance === "high"
                        ? "bg-red-50 text-red-600 border-red-200"
                        : exp.importance === "medium"
                        ? "bg-yellow-50 text-yellow-600 border-yellow-200"
                        : "bg-green-50 text-green-600 border-green-200"
                    }`}
                  >
                    {exp.importance === "high"
                      ? "Essential"
                      : exp.importance === "medium"
                      ? "Preferred"
                      : "Flexible"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-100 to-green-100 px-6 py-3 rounded-full shadow-lg">
                <span className="text-2xl">💖</span>
                <h3 className="text-xl font-bold text-emerald-700">
                  Character & Values Expectations
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {characterExpectations.map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white to-emerald-50 p-6 rounded-xl shadow-lg border border-emerald-100 transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center shadow-md">
                      <div className="text-white text-lg">✓</div>
                    </div>
                    <p className="font-medium text-gray-700">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200 shadow-lg transform transition-all duration-300 hover:shadow-xl">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-100 to-purple-100 px-6 py-3 rounded-full shadow-lg">
                <span className="text-2xl">💡</span>
                <h3 className="text-xl font-bold text-indigo-700">
                  Important Notes
                </h3>
              </div>
            </div>
            <div className="space-y-4 text-gray-700">
              <p className="text-center font-medium">
                <span className="font-bold text-indigo-600">
                  Skills I will teach:
                </span>{" "}
                Self-defense, cooking, driving, and other life skills
              </p>
              <p className="text-center font-medium">
                <span className="font-bold text-rose-600">Deal-breakers:</span>{" "}
                Smoking, drinking, open relationships, casual dating, sex
                outside marriage
              </p>
              <p className="text-center font-semibold text-indigo-700 bg-white/50 p-4 rounded-lg shadow-inner">
                Character, values, and compatibility are far more important than
                physical attributes. I am open-minded and understand that the
                right person may not meet every preference.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerExpectations;
