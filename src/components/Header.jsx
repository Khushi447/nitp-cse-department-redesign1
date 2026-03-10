import React, { useState } from "react";
import logo from "./images/logo.png";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const [openPeople, setOpenPeople] = useState(false);
  const [openResearch, setOpenResearch] = useState(false);

  return (
    <header className="w-full bg-white shadow-md">

      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">

        {/* Logo + Title */}
        <div className="flex items-center gap-3">

          <img src={logo} alt="NIT PATNA" className="h-12 w-auto" />

          <div>
            <h1 className="text-lg md:text-2xl font-bold text-[#0a3d62] leading-tight">
              Computer Science and Engineering
            </h1>

            <h2 className="text-xs md:text-base text-[#1e3799]">
              National Institute of Technology Patna
            </h2>
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:block">
          <ul className="flex gap-6 font-medium text-gray-700">

            <li>
              <Link
                to="/App"
                className="px-3 py-2 flex items-center cursor-pointer rounded-md hover:bg-blue-50 hover:text-blue-700 transition"
              >
                Overview
              </Link>
            </li>

            

<li
  className="relative group"
  onMouseEnter={() => setOpenPeople(true)}
  onMouseLeave={() => setOpenPeople(false)}
>
  <div 
    onClick={() => setOpenPeople(!openPeople)}
    className=" px-3 py-2 flex items-center cursor-pointer rounded-md hover:bg-blue-50 hover:text-blue-700 transition "
  >
    People
    <ChevronDown size={16} />
  </div>

  <ul
    className={`absolute left-0  min-w-[180px] bg-white shadow-md rounded-md border border-gray-200 z-50 transition 
    ${openPeople ? "opacity-100 visible" : "opacity-0 invisible"}
  `}
  >
    <li>
      <Link to="https://www.nitp.ac.in/Department/CSE/faculty" className="block px-4 py-2 hover:bg-blue-50">
        Faculty
      </Link>
    </li>

    <li>
      <Link to="https://www.nitp.ac.in/Department/CSE/staff" className="block px-4 py-2 hover:bg-blue-50">
        Staff
      </Link>
    </li>

    <li>
      <Link to="https://www.nitp.ac.in/Department/CSE/researchStudents" className="block px-4 py-2 hover:bg-blue-50">
        Research Students
      </Link>
    </li>
  </ul>
</li>

<li
  className="relative group"
  onMouseEnter={() => setOpenResearch(true)}
  onMouseLeave={() => setOpenResearch(false)}
>
  <div 
    onClick={() => setOpenResearch(!openResearch)}
    className=" px-3 py-2 flex items-center cursor-pointer rounded-md hover:bg-blue-50 hover:text-blue-700 transition "
  >
    Research
    <ChevronDown size={16} />
  </div>

  <ul
    className={`absolute left-0  min-w-[180px] bg-white shadow-md rounded-md border border-gray-200 z-50 transition 
    ${openResearch ? "opacity-100 visible" : "opacity-0 invisible"}
  `}
  >
    <li>
      <Link to="https://www.nitp.ac.in/Department/CSE/journal" className="block px-4 py-2 hover:bg-blue-50">
        Journal
      </Link>
    </li>

    <li>
      <Link to="https://www.nitp.ac.in/Department/CSE/patents" className="block px-4 py-2 hover:bg-blue-50">
        Patents
      </Link>
    </li>

    <li>
      <Link to="https://www.nitp.ac.in/Department/CSE/conference" className="block px-4 py-2 hover:bg-blue-50">
        Conference
      </Link>
    </li>

    <li>
      <Link to="https://www.nitp.ac.in/Department/CSE/projects" className="block px-4 py-2 hover:bg-blue-50">
        Projects
      </Link>
    </li>

  </ul>
</li>

            <li>
              <Link
                to="https://www.nitp.ac.in/Department/CSE/timeTable"
                className="px-3 py-2 flex items-center cursor-pointer rounded-md hover:bg-blue-50 hover:text-blue-700 transition"
              >
                Timetable
              </Link>
            </li>

            <li>
              <Link
                to="https://www.nitp.ac.in/Department/CSE/acadProgram"
                className="px-3 py-2 flex items-center cursor-pointer rounded-md hover:bg-blue-50 hover:text-blue-700 transition"
              >
                Academic Programs
              </Link>
            </li>

            <li>
              <Link
                to="https://www.nitp.ac.in/Department/CSE/labs"
                className="px-3 py-2 flex items-center cursor-pointer rounded-md  hover:bg-blue-50 hover:text-blue-700 transition"
              >
                Labs
              </Link>
            </li>

          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <nav className="md:hidden border-t">

          <ul className="flex flex-col p-4 gap-3 font-medium text-gray-700">

            <li>
              <Link
                to="/App"
                className="block px-3 py-2 rounded-md hover:bg-blue-50 hover:text-blue-700 transition"
              >
                Overview
              </Link>
            </li>

            <li>
              <Link
                to="/people"
                className="block px-3 py-2 rounded-md hover:bg-blue-50 hover:text-blue-700 transition"
              >
                People
              </Link>
            </li>

            <li>
              <Link
                to="/research"
                className="block px-3 py-2 rounded-md hover:bg-blue-50 hover:text-blue-700 transition"
              >
                Research
              </Link>
            </li>

            <li>
              <Link
                to="https://www.nitp.ac.in/Department/CSE/timeTable"
                className="block px-3 py-2 rounded-md hover:bg-blue-50 hover:text-blue-700 transition"
              >
                Timetable
              </Link>
            </li>

            <li>
              <Link
                to="https://www.nitp.ac.in/Department/CSE/acadProgram"
                className="block px-3 py-2 rounded-md hover:bg-blue-50 hover:text-blue-700 transition"
              >
                Academic Programs
              </Link>
            </li>

            <li>
              <Link
                to="https://www.nitp.ac.in/Department/CSE/labs"
                className="block px-3 py-2 rounded-md hover:bg-blue-50 hover:text-blue-700 transition"
              >
                Labs
              </Link>
            </li>

          </ul>

        </nav>
      )}

    </header>
  );
};

export default Header;