import React from "react";

const MyPhysicalAttributes = () => {
  const attributes = [
    { icon: "📏", value: "5' 5\"", label: "Height", note: "(165 cm)" },
    { icon: "⚖️", value: "60 kg", label: "Weight", note: "(132 lbs)" },
    { icon: "👁️", value: "Brown", label: "Eye Color" },
    { icon: "💇", value: "Dark Brown", label: "Hair Color" },
    { icon: "🎨", value: "Wheatish", label: "Complexion" },
    { icon: "💪", value: "Athletic", label: "Body Type" },
  ];

  const healthHabits = [
    { habit: "Smoking", status: "❌ Never" },
    { habit: "Drinking", status: "❌ Never" },
    { habit: "Exercise", status: "✅ Regularly" },
    { habit: "Diet", status: "🥗 Vegetarian" },
  ];

  return (
    <section
      id="physical"
      className="py-16 bg-gradient-to-b from-white to-indigo-50"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-indigo-800 mb-12 relative">
          My Physical Attributes & Lifestyle
        </h2>

        <div className="bg-gradient-to-br from-white to-indigo-50 p-8 rounded-2xl shadow-2xl mb-8 transform transition-all duration-300 hover:shadow-3xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-100 to-purple-100 px-6 py-3 rounded-full shadow-lg">
              <span className="text-2xl">🏃‍♂️</span>
              <h3 className="text-xl font-bold text-indigo-700">
                Healthy & Active Lifestyle
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-10">
            {attributes.map((attr, index) => (
              <div
                key={index}
                className="bg-gradient-to-b from-white to-indigo-50 p-6 rounded-xl text-center border border-indigo-100 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-indigo-200"
              >
                <div className="text-4xl mb-3 transform hover:scale-110 transition-transform duration-300">
                  {attr.icon}
                </div>
                <div className="text-2xl font-bold text-indigo-700 mb-1">
                  {attr.value}
                </div>
                <div className="text-gray-600 font-medium">{attr.label}</div>
                {attr.note && (
                  <div className="text-gray-500 text-sm mt-1">{attr.note}</div>
                )}
              </div>
            ))}
          </div>

          <div className="mb-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-100 to-emerald-100 px-6 py-3 rounded-full shadow-lg">
                <span className="text-2xl">💚</span>
                <h3 className="text-xl font-bold text-emerald-700">
                  Health Habits & Lifestyle
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {healthHabits.map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-b from-white to-gray-50 p-6 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <div className="text-lg font-semibold text-gray-700 mb-2">
                    {item.habit}
                  </div>
                  <div className="text-2xl font-bold transform hover:scale-110 transition-transform duration-300">
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-indigo-100">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-100 to-orange-100 px-6 py-3 rounded-full shadow-lg">
                <span className="text-2xl">🌟</span>
                <h3 className="text-xl font-bold text-amber-700">
                  Special Skills & Languages
                </h3>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {[
                "🏊 Swimming",
                "🥊 Mixed Martial Arts",
                "🚗 Car Driving",
                "🏍️ Bike Driving",
                "💻 MERN Stack",
              ].map((skill, index) => (
                <span
                  key={index}
                  className="bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 px-5 py-2.5 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:bg-gradient-to-r hover:from-indigo-200 hover:to-purple-200"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="text-center">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-100 to-cyan-100 px-6 py-3 rounded-full shadow-lg">
                <span className="text-xl">🗣️</span>
                <p className="font-medium text-blue-700">
                  Languages: Marathi (Native), Hindi, English
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MyPhysicalAttributes;
