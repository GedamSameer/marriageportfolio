import React from "react";

const MarriageExpectations = () => {
  const expectations = [
    {
      icon: "⏰",
      title: "Marriage Timeline",
      description:
        "6 months to 1 year after engagement. About 1 year after first meeting.",
    },
    {
      icon: "👶",
      title: "Children Planning",
      description: "Want 2 children (1 girl, 1 boy) soon after marriage",
    },
    {
      icon: "🏠",
      title: "Living Arrangements",
      description:
        "Prefer separate floor privacy if living with parents. Willing to find remote work to stay with family.",
    },
    {
      icon: "💸",
      title: "Financial Arrangements",
      description: "No dowry expected. Believe in complete financial equality.",
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Family Involvement",
      description:
        "Parents welcome to live with us. Healthy family that doesn't interfere in our married life preferred.",
    },
    {
      icon: "🛡️",
      title: "Future Planning",
      description:
        "Will teach wife self-defense, driving, cooking. Want her to be financially independent.",
    },
  ];

  const importantPoints = [
    "Marriage is for life - I believe in working through issues rather than divorce",
    "No alimony expectations in case of unexpected separation",
    "If anything happens to me, wife should be able to support herself and children",
    "Wife free to remarry if I pass away, but should care for our children",
    "Will treat in-laws as my own parents, expect help during emergencies",
  ];

  return (
    <section id="expectations" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-indigo-800 mb-12 relative">
          Marriage Expectations & Future Planning
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {expectations.map((exp, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-indigo-50 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-indigo-100 transform hover:scale-105 group"
            >
              <div className="text-4xl mb-6 text-center transform group-hover:scale-110 transition-transform duration-300">
                {exp.icon}
              </div>
              <h3 className="text-2xl font-bold text-center text-indigo-700 mb-4">
                {exp.title}
              </h3>
              <p className="text-gray-600 text-center">{exp.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-2xl shadow-xl border-l-4 border-amber-500 transform transition-all duration-300 hover:shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-100 to-purple-100 px-6 py-3 rounded-full shadow-lg">
              <span className="text-2xl">💡</span>
              <h3 className="text-xl font-bold text-indigo-700">
                Important Considerations for Marriage
              </h3>
            </div>
          </div>
          <div className="space-y-6">
            {importantPoints.map((point, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-white/70 p-5 rounded-xl shadow-sm transform transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                  <div className="text-white font-bold">•</div>
                </div>
                <p className="text-gray-700 font-medium">{point}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-white rounded-xl shadow-lg transform transition-all duration-300 hover:shadow-xl">
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-100 to-emerald-100 px-6 py-3 rounded-full shadow-lg">
                <span className="text-2xl">🌟</span>
                <h4 className="text-xl font-bold text-emerald-700">
                  Vision for Married Life
                </h4>
              </div>
            </div>
            <p className="text-center text-gray-700 font-medium">
              I envision a marriage built on mutual respect, shared values, and
              companionship. A healthy, fun-loving relationship where we care
              for each other, grow together, and build a strong family
              foundation for our children.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarriageExpectations;
