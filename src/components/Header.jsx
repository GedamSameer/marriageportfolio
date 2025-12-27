import React, { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: "about", label: "About Me" },
    { id: "physical", label: "My Physical Attributes" },
    { id: "partner-expectations", label: "Partner Expectations" },
    { id: "values", label: "My Values" },
    { id: "expectations", label: "Marriage Expectations" },
    { id: "family", label: "Family Background" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-4">
        <nav className="flex justify-between items-center py-5">
          <div className="text-2xl font-bold text-indigo-600">
            Sameer Gedam's Portfolio
          </div>

          <button
            className="md:hidden text-indigo-600 text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>

          <ul
            className={`md:flex space-x-8 ${
              isMenuOpen ? "block" : "hidden"
            } md:block absolute md:relative top-full left-0 w-full md:w-auto bg-white md:bg-transparent shadow-md md:shadow-none p-4 md:p-0`}
          >
            {navItems.map((item) => (
              <li key={item.id} className="my-2 md:my-0">
                <a
                  href={`#${item.id}`}
                  className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
