import React from "react";

const Contact = () => {
  const contactItems = [
    {
      icon: "📱",
      title: "My WhatsApp",
      detail: "9623921609",
      note: "You can message me anytime, but I'll reply early morning or late night due to work commitments",
      bg: "from-blue-50 to-cyan-50",
      border: "border-blue-200",
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Parents' Contact",
      detail: "7888032562",
      note: "Parents should contact my parents via WhatsApp/call (Same WhatsApp number)",
      bg: "from-purple-50 to-pink-50",
      border: "border-purple-200",
    },
    {
      icon: "📧",
      title: "Email",
      detail: "samgedam0@gmail.com",
      note: "For formal communication and documentation",
      bg: "from-indigo-50 to-blue-50",
      border: "border-indigo-200",
    },
    {
      icon: "👩",
      title: "For Interested Girls",
      detail: "Direct Contact Welcome",
      note: "Girls interested in marriage can contact me personally",
      bg: "from-rose-50 to-pink-50",
      border: "border-rose-200",
    },
  ];

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-indigo-800 mb-12 relative">
          Contact Information
        </h2>

        <div className="flex flex-col items-center">
          <div className="bg-gradient-to-br from-white to-indigo-50 p-10 rounded-2xl shadow-2xl max-w-4xl w-full border border-indigo-100 transform transition-all duration-300 hover:shadow-3xl">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-4 bg-gradient-to-r from-indigo-100 to-purple-100 px-8 py-4 rounded-full shadow-lg">
                <span className="text-3xl">📞</span>
                <div>
                  <h3 className="text-xl font-bold text-indigo-700">
                    Contact Details
                  </h3>
                  <p className="text-sm text-indigo-600">
                    Multiple ways to connect with me and my family
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {contactItems.map((item, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${item.bg} p-6 rounded-xl shadow-lg border ${item.border} transform transition-all duration-300 hover:scale-105 hover:shadow-xl`}
                >
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <div className="text-3xl transform hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <span className="text-xl font-bold text-gray-800">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-center text-gray-800 mb-2">
                    {item.detail}
                  </p>
                  <p className="text-sm text-center text-gray-600">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200 shadow-lg transform transition-all duration-300 hover:shadow-xl">
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-100 to-purple-100 px-6 py-3 rounded-full shadow-lg">
                  <span className="text-2xl">⏰</span>
                  <h4 className="text-xl font-bold text-indigo-700">
                    Contact Protocol & Availability
                  </h4>
                </div>
              </div>
              <div className="space-y-4 text-gray-700">
                <div className="bg-white/70 p-4 rounded-lg shadow-sm">
                  <p className="text-center font-medium">
                    <span className="font-bold text-indigo-600">
                      Preferred Contact Times:
                    </span>
                    <br />
                    <span className="text-sm">
                      Early morning or late night replies (due to job
                      commitments)
                    </span>
                  </p>
                </div>
                <div className="bg-white/70 p-4 rounded-lg shadow-sm">
                  <p className="text-center font-medium">
                    <span className="font-bold text-purple-600">
                      Initial Contact Preference:
                    </span>
                    <br />
                    <span className="text-sm">
                      Parents contact parents first, but girls can also contact
                      me directly
                    </span>
                  </p>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg shadow-sm border border-green-200">
                  <p className="text-center font-bold text-emerald-700">
                    You can WhatsApp me anytime - I'll respond when available
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
