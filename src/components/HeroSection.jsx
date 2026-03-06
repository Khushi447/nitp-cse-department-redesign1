import { useState, useEffect } from "react";
import dep1 from "./images/dep1.png";
import dep2 from "./images/dep2.png";

import {
  User,
  LayoutDashboard,
  Users,
  UserCheck,
  UserCog,
  Laptop,
  Calendar,
  Home,
  Medal,
  ShieldAlert,
  Venus,
  UserRound,
  Activity,
  Cpu,
  HeartPulse,
  Landmark,
  Trophy,
  Bus,
  Building2,
  Building,
  Scale,
  FileText,
  Briefcase,
  Shield,
  Wallet,
  LayoutList,
} from "lucide-react";

import {
  Info,
  GraduationCap,
  CalendarDays,
  IndianRupee,
  Bell,
  LayoutGrid,
  FileBarChart,
  Newspaper,
  CreditCard,
  Award,
  BookOpen,
} from "lucide-react";

function HeroSection() {
  const images = [dep2, dep1];

  const [currentIndex, setCurrentIndex] = useState(0);

  /* mobile dropdown state */
  const [openMenu, setOpenMenu] = useState(null);

  /* detect screen size */
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  /* dropdown toggle for mobile */
  const toggleMenu = (menu) => {
    if (!isMobile) return;
    setOpenMenu(openMenu === menu ? null : menu);
  };

  /* slider */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1,
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-[600px] overflow-hidden">
      {/* Background Images */}

      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt="CSE Department"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/15"></div>

      {/* Navbar */}

      <div className="absolute top-0 left-0 w-full z-20">
        <div className="flex flex-wrap justify-center lg:justify-center gap-4 lg:gap-6 bg-white/20 backdrop-blur-md text-white text-sm lg:text-lg font-medium px-4 lg:px-10 py-3 lg:py-4 shadow-xl">
          {/* Institute */}

          <div
            className="relative group cursor-pointer"
            onClick={() => toggleMenu("institute")}
          >
            <span>Institute ▾</span>

            <div
              className={`
absolute top-full left-1/2 -translate-x-1/2 z-50 pt-2
${
  isMobile
    ? openMenu === "institute"
      ? "block"
      : "hidden"
    : "hidden group-hover:block"
}
`}
            >
              <div className="bg-white text-gray-800 w-[90vw] lg:w-[480px] rounded-xl shadow-xl px-5 py-4">
                <h2 className="text-lg font-semibold mb-3 border-b pb-2">
                  Institute
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-1 text-[14px]">
                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Info size={16} /> About
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Award size={16} />
                    <a href="https://www.nitp.ac.in/Others/NITAct">
                      NIT Status and Acts
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <FileBarChart size={16} /> Reports
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Newspaper size={16} />
                    <a href="https://www.nitp.ac.in/Institute/Magazine">
                      Magazine
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <CreditCard size={16} />
                    <a href="https://drive.google.com/file/d/1Njk4q-iZudKaNHgZ7eYprCfaFKd1BroC/view?usp=sharing">
                      PAN / GST
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Administration */}

          <div
            className="relative group cursor-pointer"
            onClick={() => toggleMenu("admin")}
          >
            <span>Administration ▾</span>

            <div
              className={`
absolute top-full left-1/2 -translate-x-1/2 z-50 pt-4
${
  isMobile
    ? openMenu === "admin"
      ? "block"
      : "hidden"
    : "hidden group-hover:block"
}
`}
            >
              <div className="bg-white text-gray-800 w-[90vw] lg:w-[480px] rounded-2xl shadow-2xl px-5 py-4">
                <h2 className="text-lg font-semibold mb-3 border-b pb-2">
                  Administration
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-1 text-[14px]">
                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <User size={16} />
                    <a href="https://www.nitp.ac.in/Administration/Visitor">
                      Visitor
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Building size={16} />
                    <a href="https://www.nitp.ac.in/Institute/Director">
                      Director
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Landmark size={16} />
                    <a href="https://www.nitp.ac.in/Administration/CONIT">
                      NITs Council
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Briefcase size={16} />
                    <a href="https://www.nitp.ac.in/Administration/Registrar">
                      Registrar
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Users size={16} />
                    <a href="https://www.nitp.ac.in/Administration/BOG">
                      Board of Governors
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Users size={16} />
                    <a href="https://www.nitp.ac.in/Administration/Deans">
                      Deans
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Scale size={16} />
                    <a href="https://www.nitp.ac.in/Administration/Senate">
                      Senate
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <User size={16} />
                    <a href="https://www.nitp.ac.in/Administration/HOD">
                      HoD
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Scale size={16} />
                    <a href="https://www.nitp.ac.in/Administration/Proctorial_Board/cheif-proctor">
                      Chief Proctor
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <User size={16} />
                    <a href="https://www.nitp.ac.in/Administration/CVO">
                      Chief Vigilance Officer
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Users size={16} />
                    <a href="https://www.nitp.ac.in/Administration/SUH">
                      Service Unit Heads
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Scale size={16} />
                    <a href="https://www.nitp.ac.in/Administration/BWC">
                      Building Work Committee
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Wallet size={16} />
                    <a href="https://www.nitp.ac.in/Administration/FinanceCommittee">
                      Finance Committee
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Shield size={16} />
                    <a href="https://www.nitp.ac.in/Administration/Proctorial_Board">
                      Proctorial Board
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <FileText size={16} />
                    <a href="https://www.nitp.ac.in/Department/CSE#">
                      Committees
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <LayoutList size={16} />
                    <a href="https://drive.google.com/file/d/1-rCS5RsPydppIQKOYVM8qNYK8y4tUTMZ/view?usp=sharing">
                      Organisation Chart
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <LayoutList size={16} />
                    <a href="https://www.nitp.ac.in/Department/CSE#">
                      Minutes of Meeting
                    </a>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Academics */}

          <div
            className="relative group cursor-pointer"
            onClick={() => toggleMenu("academics")}
          >
            <span>Academics ▾</span>

            <div
              className={`
absolute top-full left-1/2 -translate-x-1/2 z-50 pt-4
${
  isMobile
    ? openMenu === "academics"
      ? "block"
      : "hidden"
    : "hidden group-hover:block"
}
`}
            >
              <div className="bg-white text-gray-800 w-[90vw] lg:w-[480px] rounded-2xl shadow-2xl px-5 py-4">
                <h2 className="text-lg font-semibold mb-3 border-b pb-2">
                  Academics
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-1 text-[14px]">
                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <LayoutGrid size={16} /> Departments
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <LayoutDashboard size={16} />
                    <a href="https://www.nitp.ac.in/Academic/Intranet">
                      Intranet Portal
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <GraduationCap size={16} />
                    <a href="https://www.nitp.ac.in/Course">Programmes</a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <CalendarDays size={16} />
                    <a href="https://www.nitp.ac.in/Academic/Calender">
                      Academic Calendar
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <FileText size={16} />
                    <a href="https://www.nitp.ac.in/Academic/Curriculam">
                      Rules & Regulations
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <GraduationCap size={16} />
                    <a href="https://www.nitp.ac.in/Academic/Admission">
                      Admission
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <IndianRupee size={16} />
                    <a href="https://www.nitp.ac.in/Academic/Fee">
                      Fee Structure
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Bell size={16} />
                    <a href="https://www.nitp.ac.in/Notices/Academic">
                      Academic Notices
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Award size={16} />
                      Centre of Excellence
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Award size={16} />
                    <a href="https://www.nitp.ac.in/Student/Scholarship">
                      Scholarship
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                    <a href="https://www.nitp.ac.in/Academic/Patent">
                      Patents
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                    <a href="https://www.nitp.ac.in/Academic/Publication">
                      Publications
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                    <a href="https://www.nitp.ac.in/Academic/Projects">
                      Projects
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                    <a href="https://www.nitp.ac.in/Academic/Projects">
                      BIS Dashboard
                    </a>
                  </div>

                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                    <a href="https://www.nitp.ac.in/Academic/Projects">
                      Format of Official Documents
                    </a>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Faculty & Staff */}

          <div
            className="relative group cursor-pointer"
            onClick={() => toggleMenu("faculty")}
          >
            <span>Faculty & Staff ▾</span>

            <div
              className={`
absolute top-full left-1/2 -translate-x-1/2 z-50 pt-4
${
  isMobile
    ? openMenu === "faculty"
      ? "block"
      : "hidden"
    : "hidden group-hover:block"
}
`}
            >
              <div className="bg-white text-gray-800 w-[90vw] lg:w-[460px] rounded-2xl shadow-2xl px-5 py-4">
                <h2 className="text-lg font-semibold mb-3 border-b pb-2">
                  Faculty & Staff
                </h2>

                <div className="space-y-1 text-[14px]">
                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Users size={16} /> 
                    <a href="https://www.nitp.ac.in/Academic/Faculty&Staff/AllFaculty">Faculty Directory</a>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <UserCheck size={16} /> 
                    <a href="https://www.nitp.ac.in/Academic/Faculty&Staff/AllOfficers">Officers Directory</a>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <UserCog size={16} /> 
                    <a href="https://www.nitp.ac.in/Academic/Faculty&Staff/Others">Staff Directory</a>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <LayoutDashboard size={16} /> 
                    <a href="https://admin.nitp.ac.in/">Admin Portal</a>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Laptop size={16} /> 
                    <a href="http://exam.nitp.ac.in/">Faculty Academic Portal</a>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <FileText size={16} /> 
                    <a href="https://www.nitp.ac.in/Academic/Faculty&Staff/forms">Staff Claim Form</a>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Calendar size={16} />
                    <a href="https://www.nitp.ac.in/Academic/Holidays">Holidays / Restricted Holidays</a>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Students */}

          <div
            className="relative group cursor-pointer"
            onClick={() => toggleMenu("students")}
          >
            <span>Students ▾</span>

            <div
              className={`
absolute top-full left-1/2 -translate-x-1/2 z-50 pt-4
${
  isMobile
    ? openMenu === "students"
      ? "block"
      : "hidden"
    : "hidden group-hover:block"
}
`}
            >
              <div className="bg-white text-gray-800 w-[90vw] lg:w-[520px] rounded-2xl shadow-2xl px-6 py-5">
                <h2 className="text-lg font-semibold mb-4 border-b pb-2">
                  Students
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-2 text-[14px]">
                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Home size={16} /> 
                    <a href="https://www.nitp.ac.in/Facilities/Hostel">Hostel & Mess</a>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Medal size={16} /> 
                    <a href="https://www.nitp.ac.in/Student/Scholarship">Scholarship</a>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Users size={16} /> 
                    <a href="https://www.nitp.ac.in/Student/Clubs">Clubs / Societies</a>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <ShieldAlert size={16} />
                    <a href="https://www.nitp.ac.in/Student/AntiRagging">Anti Ragging</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <CreditCard size={16} />
                    <a href="https://mis.nitp.ac.in/Student/UGPG/UGPGRegistrationForm.aspx">Fee Payment</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Venus size={16} />
                    <a href="https://www.nitp.ac.in/Facilities/WomanCell">Women Cell</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <UserRound size={16} />
                    <a href="https://www.nitp.ac.in/Facilities/SCST">SC / ST Cell</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Activity size={16} />
                    <a href="https://www.nitp.ac.in/Student/SAC">Student Activity Center</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Cpu size={16} />
                    <a href="https://www.nitp.ac.in/Student/TechFest">Tech Fest</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Users size={16} />
                    <a href="https://www.nitp.ac.in/Student/NSS">NSS@NITP</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Building2 size={16} />
                    <a href="https://www.nitp.ac.in/Student/E-Cell">E-Cell</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Users size={16} />
                    <a href="https://www.nitp.ac.in/Student/UnnatBharat">Unnat Bharat</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Laptop size={16} />
                    <a href="https://mis.nitp.ac.in/">Academic Portal (New)</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Laptop size={16} />
                    <a href="http://exam.nitp.ac.in:9001/default.aspx?ReturnUrl=%2f">Academic Portal (Old)</a> 
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Facilities */}

          <div
            className="relative group cursor-pointer"
            onClick={() => toggleMenu("facilities")}
          >
            <span>Facilities ▾</span>

            <div
              className={`
absolute top-full left-1/2 -translate-x-1/2 z-50 pt-4
${
  isMobile
    ? openMenu === "facilities"
      ? "block"
      : "hidden"
    : "hidden group-hover:block"
}
`}
            >
              <div className="bg-white text-gray-800 w-[90vw] lg:w-[420px] rounded-2xl shadow-2xl px-6 py-5">
                <h2 className="text-lg font-semibold mb-4 border-b pb-2">
                  Facilities
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-1 text-[14px]">
                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Building2 size={16} />
                    <a href="https://www.nitp.ac.in/Facilities/IncubationCenter">Incubation Center</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Cpu size={16} />
                    <a href="https://www.nitp.ac.in/Facilities/ComputerCenter">Computer Center</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <HeartPulse size={16} />
                    <a href="https://www.nitp.ac.in/Facilities/MedicalFacilities">Health Center</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Trophy size={16} />
                    <a href="https://www.nitp.ac.in/Facilities/SportsFacilities">Sports Facilities</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                    <a href="https://www.nitp.ac.in/Facilities/Library">Library</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Landmark size={16} />
                    <a href="https://www.nitp.ac.in/Facilities/Bank">Bank</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Bus size={16} />
                    <a href="https://www.nitp.ac.in/Facilities/Emu">EMU</a> 
                  </div>

                  <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Building2 size={16} />
                    <a href="https://www.nitp.ac.in/Facilities/Esu">ESU</a> 
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
