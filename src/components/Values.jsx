import React from "react";

const Values = () => {
  const values = [
    {
      icon: "🤝",
      title: "Loyalty & Commitment",
      description:
        "I believe in complete loyalty in relationships. No open relationships, hookups, or casual dating.",
    },
    {
      icon: "🙏",
      title: "Religious Values",
      description:
        "I am a Buddhist who practices meditation and prayer. I respect all religions and expect mutual respect.",
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Family First",
      description:
        "Family is my highest priority. I believe in creating a nurturing home environment with strong family bonds.",
    },
    {
      icon: "⚖️",
      title: "Gender Equality",
      description:
        "I believe in true gender equality while maintaining respect for traditional family values.",
    },
    {
      icon: "💰",
      title: "Financial Responsibility",
      description:
        "I am against dowry and believe in financial equality. I will teach my wife to be financially independent.",
    },
    {
      icon: "🧠",
      title: "Continuous Learning",
      description:
        "I believe in lifelong learning and self-improvement, both for myself and my future family.",
    },
  ];

  return (
    <section
      id="values"
      className="py-16 bg-gradient-to-b from-indigo-50 to-white"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-indigo-800 mb-12 relative">
          My Core Values & Beliefs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-indigo-50 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-indigo-100 transform hover:scale-105 group"
            >
              <div className="text-4xl mb-6 text-center transform group-hover:scale-110 transition-transform duration-300">
                {value.icon}
              </div>
              <h3 className="text-2xl font-bold text-center text-indigo-700 mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600 text-center">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-gradient-to-r from-white to-amber-50 rounded-2xl shadow-xl border-l-4 border-amber-500 transform transition-all duration-300 hover:shadow-2xl">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-100 to-orange-100 px-6 py-3 rounded-full shadow-lg">
              <span className="text-2xl">💭</span>
              <h3 className="text-xl font-bold text-amber-700">
                Personal Philosophy on Relationships
              </h3>
            </div>
          </div>
          <div className="space-y-4 text-gray-700">
            <p className="text-center font-medium">
              <span className="font-bold text-indigo-600">On Intimacy:</span> I
              believe in a balanced approach to physical intimacy. While
              important in marriage, I value emotional connection and
              companionship more than frequent physical intimacy.
            </p>
            <p className="text-center font-medium">
              <span className="font-bold text-amber-600">On Celibacy:</span> I
              aspire towards practicing brahmacharya (celibacy) within marriage
              after initial years, focusing energy on family, career, and
              spiritual growth.
            </p>
            <p className="text-center font-bold text-indigo-700 bg-white/50 p-4 rounded-lg shadow-inner">
              I believe sex should only be within the context of marriage and
              value quality over quantity in intimacy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;
