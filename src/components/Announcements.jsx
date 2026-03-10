import React from "react";
import { Link } from "react-router-dom";



const Announcements = () => {
  const announcements = [
    { id: 1, text: "Mid Semester Examination schedule released." },
    { id: 2, text: "Ph.D. admission interview dates announced." },
    { id: 3, text: "Workshop on Artificial Intelligence next week." },
    { id: 4, text: "B.Tech project review meeting on Friday." },
    { id: 5, text: "Guest lecture on Data Science tomorrow." },
    { id: 6, text: "Registration open for coding competition." },
  ];

  return (
    <section >

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-gray-100">

          {/* Heading */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">
              Announcements
            </h2>
          </div>

          {/* Scrollable List */}
          <div className="max-h-56 overflow-y-auto pr-2">
            <ul className="space-y-4">
              {announcements.map((item) => (
                <li key={item.id}>
                  <a
                    href="#"
                    className="flex items-start gap-2 text-gray-700 hover:text-blue-600 transition"
                  >
                    <span className="text-blue-600 font-bold">•</span>
                    <span className="hover:underline">{item.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* View All Button */}
          <div className="mt-6 text-left">
            <Link
              to="/all-announcements"
              className="inline-block px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-600 transition"
            >
              View All Announcements →
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Announcements;