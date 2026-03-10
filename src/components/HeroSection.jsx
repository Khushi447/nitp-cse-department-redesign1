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
                  <a href="https://www.nitp.ac.in/Department/CSE/about" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Info size={16} /> 
                    <span>About</span>
                  </a>

                  <a href="https://www.nitp.ac.in/Others/NITAct" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Award size={16} />
                    <span>NIT Status and Acts</span>
                    </a>
                 

                  <a href="https://www.nitp.ac.in/Others/Report" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <FileBarChart size={16} /> 
                    <span>Reports</span>
                  </a>

                  <a href="https://www.nitp.ac.in/Institute/Magazine" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Newspaper size={16} />
                      <span>Magazine</span>
                    </a>

                  <a href="https://drive.google.com/file/d/1Njk4q-iZudKaNHgZ7eYprCfaFKd1BroC/view?usp=sharing" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <CreditCard size={16} />
                      <span>PAN / GST</span>
                    </a>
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
                  <a href="https://www.nitp.ac.in/Administration/Visitor" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <User size={16} />
                      <span>Visitor</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Institute/Director" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Building size={16} />
                      <span>Director</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/CONIT" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Landmark size={16} />
                      <span>NITs Council</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/Registrar" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Briefcase size={16} />
                      <span>Registrar</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/BOG" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Users size={16} />
                      <span>Board of Governors</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/Deans" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Users size={16} />
                      <span>Deans</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/Senate" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Scale size={16} />
                      <span>Senate</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/HOD" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <User size={16} />
                      <span>HoD</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/Proctorial_Board/cheif-proctor" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Scale size={16} />
                      <span></span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/CVO" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <User size={16} />
                      <span>Chief Vigilance Officer</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/SUH" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Users size={16} />
                      <span>Service Unit Heads</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/BWC" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Scale size={16} />
                      <span>Building Work Committee</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/FinanceCommittee" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Wallet size={16} />
                      <span>Finance Committee</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Administration/Proctorial_Board" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Shield size={16} />
                      <span>Proctorial Board</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Department/CSE#" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <FileText size={16} />
                      <span>Committees</span>
                    </a>

                  <a href="https://drive.google.com/file/d/1-rCS5RsPydppIQKOYVM8qNYK8y4tUTMZ/view?usp=sharing" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <LayoutList size={16} />
                      <span>Organisation Chart</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Department/CSE#" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <LayoutList size={16} />
                      <span>Minutes of Meeting</span>
                    </a>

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
                  <a href="https://www.nitp.ac.in/Department" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <LayoutGrid size={16} /> 
                    <span>Departments</span>
                  </a>

                  <a href="https://www.nitp.ac.in/Academic/Intranet" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <LayoutDashboard size={16} />
                      <span>Intranet Portal</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Course" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <GraduationCap size={16} />
                    <span>Programmes</span>
                    </a>


                  <a href="https://www.nitp.ac.in/Academic/Calender" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <CalendarDays size={16} />
                      <span>Academic Calendar</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/Curriculam" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <FileText size={16} />
                      <span>Rules & Regulations</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/Admission" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <GraduationCap size={16} />
                      <span>Admission</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/Fee" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <IndianRupee size={16} />
                      <span>Fee Structure</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Notices/Academic" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Bell size={16} />
                      <span>Academic Notices</span>
                    </a>

                  <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Award size={16} />
                      <span>Centre of Excellence</span>
                  </a>

                  <a href="https://www.nitp.ac.in/Student/Scholarship" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <Award size={16} />
                      <span>Scholarship</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/Patent" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                     <span> Patents</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/Publication" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                      <span>Publications</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/Projects" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                      <span>Projects</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/BIS" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                      <span>BIS Dashboard</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/Format" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                      <span>Format of Official Documents</span>
                    </a>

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
                  <a href="https://www.nitp.ac.in/Academic/Faculty&Staff/AllFaculty" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Users size={16} /> 
                    <span>Faculty Directory</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/Faculty&Staff/AllOfficers" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <UserCheck size={16} /> 
                    <span>Officers Directory</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/Faculty&Staff/Others" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <UserCog size={16} /> 
                    <span>Staff Directory</span>
                    </a>

                  <a href="https://admin.nitp.ac.in/" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <LayoutDashboard size={16} /> 
                    <span>Admin Portal</span>
                    </a>

                  <a href="http://exam.nitp.ac.in/" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Laptop size={16} /> 
                    <span>Faculty Academic Portal</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/Faculty&Staff/forms" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <FileText size={16} /> 
                    <span>Staff Claim Form</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Academic/Holidays" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Calendar size={16} />
                    <span>Holidays / Restricted Holidays</span>
                    </a>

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
                  <a href="https://www.nitp.ac.in/Facilities/Hostel" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Home size={16} /> 
                    <span>Hostel & Mess</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Student/Scholarship" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Medal size={16} /> 
                    <span>Scholarship</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Student/Clubs" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Users size={16} /> 
                    <span>Clubs / Societies</span>
                    </a>

                  <a href="https://www.nitp.ac.in/Student/AntiRagging" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <ShieldAlert size={16} />
                    <span>Anti Ragging</span>
                    </a> 

                  <a href="https://mis.nitp.ac.in/Student/UGPG/UGPGRegistrationForm.aspx" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <CreditCard size={16} />
                    <span>Fee Payment</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Facilities/WomanCell" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Venus size={16} />
                    <span>Women Cell</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Facilities/SCST" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <UserRound size={16} />
                    <span>SC / ST Cell</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Student/SAC" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Activity size={16} />
                    <span>Student Activity Center</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Student/TechFest" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Cpu size={16} />
                    <span>Tech Fest</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Student/NSS" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Users size={16} />
                    <span>NSS@NITP</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Student/E-Cell" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Building2 size={16} />
                    <span>E-Cell</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Student/UnnatBharat" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Users size={16} />
                    <span>Unnat Bharat</span>
                    </a> 

                  <a href="https://mis.nitp.ac.in/" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Laptop size={16} />
                    <span>Academic Portal (New)</span>
                    </a> 

                  <a href="http://exam.nitp.ac.in:9001/default.aspx?ReturnUrl=%2f" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Laptop size={16} />
                    <span>Academic Portal (Old)</span>
                    </a> 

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
                  <a href="https://www.nitp.ac.in/Facilities/IncubationCenter" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Building2 size={16} />
                    <span>Incubation Center</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Facilities/ComputerCenter" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Cpu size={16} />
                    <span>Computer Center</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Facilities/MedicalFacilities" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <HeartPulse size={16} />
                    <span>Health Center</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Facilities/SportsFacilities" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Trophy size={16} />
                    <span>Sports Facilities</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Facilities/Library" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <BookOpen size={16} />
                    <span>Library</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Facilities/Bank" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Landmark size={16} />
                    <span>Bank</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Facilities/Emu" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Bus size={16} />
                    <span>EMU</span>
                    </a> 

                  <a href="https://www.nitp.ac.in/Facilities/Esu" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100">
                    <Building2 size={16} />
                    <span>ESU</span>
                    </a> 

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
