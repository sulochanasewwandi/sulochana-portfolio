
import { useState } from "react";

import {
  Mail,
  ArrowUpRight,
  Code2,
  Menu,
  X,
} from "lucide-react";
import profile from "./assets/profile.jpg";
import { FaGithub, FaLinkedin } from "react-icons/fa";


function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = ["Home", "About", "Skills", "Projects","Education", "Contact"];

  return (
    <main className="min-h-screen bg-[#090b16] text-white">

      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#090b16]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#home" className="text-2xl font-bold tracking-wide">
            SULOCHANA<span className="text-purple-400">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-gray-400 transition hover:text-purple-400"
              >
                {link}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-purple-500 md:block"
          >
            Let's Talk <ArrowUpRight size={16} className="ml-1 inline" />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-white/10 px-6 py-6 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-gray-300 hover:text-purple-400"
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28"
      >
        <div className="absolute left-0 top-40 h-72 w-72 rounded-full bg-purple-700/20 blur-[120px]" />
        <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 py-16 md:grid-cols-2">

          <div>
            <p className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
              <span className="h-px w-10 bg-purple-400" />
              Hello, I'm
            </p>

            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              Sulochana
              <span className="block text-purple-400">Sewwandi </span>
            </h1>

            <h2 className="mt-6 text-xl font-semibold text-gray-200 md:text-2xl">
              Aspiring Software Engineer
              <span className="text-purple-400"> & </span>
              QA Engineer
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-gray-400">
              I am an IT undergraduate passionate about building
              reliable software, developing creative solutions,
              and ensuring quality through software testing.
              Always eager to learn, grow, and explore new technologies.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-purple-600 px-7 py-3.5 font-semibold transition hover:-translate-y-1 hover:bg-purple-500"
              >
                View My Work <ArrowUpRight className="ml-2 inline" size={18} />
              </a>

              <a
                href="#contact"
                className="rounded-full border border-white/20 px-7 py-3.5 font-semibold transition hover:border-purple-400 hover:text-purple-400"
              >
                Contact Me
              </a>

              <a
                href="/Sulochana-CV.pdf"
                download
                className="rounded-full border border-purple-400 px-7 py-3.5 font-semibold text-purple-300 transition hover:bg-purple-600 hover:text-white"
              >
                Download My CV ↓
              </a>

            </div>

            <div className="mt-10 flex items-center gap-5">
              <a href="https://github.com/sulochanasewwandi" target="_blank" rel="noreferrer" className="text-gray-400 transition hover:text-purple-400">
                <FaGithub size={23} />
              </a>

              <a
                href="https://www.linkedin.com/in/sewwandi-sulochana-293684459/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 transition hover:text-purple-400"
              >
  <FaLinkedin size={23} />
</a>

              <a href="sulochanadayananda5@gmail.com" className="text-gray-400 transition hover:text-purple-400">
                <Mail size={23} />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-5 rounded-full bg-purple-600/20 blur-3xl" />

              <div className="relative h-72 w-72 overflow-hidden rounded-full border-2 border-purple-400/50 bg-[#17172a] shadow-2xl shadow-purple-900/30 md:h-96 md:w-96">
                <img
                   src={profile}
                   alt="Sulochana"
                   className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute -bottom-4 -left-8 rounded-2xl border border-white/10 bg-[#17172a] px-5 py-3 shadow-xl">
                <p className="text-sm font-semibold">IT Undergraduate</p>
                <p className="text-xs text-gray-400">Software & QA </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      <div className="border-t border-white/10" />

      {/* Other sections will be added next */}
      
{/* About Section */}
<section id="about" className="bg-[#0d1020] px-6 py-24">
  <div className="mx-auto max-w-7xl">

    <div className="mb-12 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
        Get To Know Me
      </p>
      <h2 className="text-4xl font-bold md:text-5xl">
        About <span className="text-purple-400">Me</span>
      </h2>
    </div>

    <div className="grid items-center gap-12 md:grid-cols-2">

      <div>
        <h3 className="mb-5 text-2xl font-bold">
          IT Undergraduate & Future IT Professional
        </h3>

        <p className="mb-5 leading-8 text-gray-400">
          I am an Information Technology undergraduate
          pursuing a Bachelor of Technology degree.
          I am passionate about software development,
          problem-solving, and software quality assurance.
        </p>

        <p className="leading-8 text-gray-400">
          I enjoy developing applications, working with
          databases, designing user-friendly interfaces,
          and identifying software defects through testing.
          I am continuously improving my technical skills
          and exploring new technologies.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5">

        <div className="rounded-2xl border border-white/10 bg-[#17172a] p-7">
          <h3 className="mb-3 text-3xl font-bold text-purple-400">01</h3>
          <p className="font-semibold">Software Development</p>
          <p className="mt-2 text-sm text-gray-400">
            Building practical applications and solutions.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#17172a] p-7">
          <h3 className="mb-3 text-3xl font-bold text-purple-400">02</h3>
          <p className="font-semibold">Quality Assurance</p>
          <p className="mt-2 text-sm text-gray-400">
            Testing software and identifying defects.
          </p>
        </div>

        <div className="col-span-2 rounded-2xl border border-white/10 bg-[#17172a] p-7">
          <h3 className="mb-2 text-xl font-bold text-purple-400">
            My Career Goal
          </h3>
          <p className="leading-7 text-gray-400">
            To grow as a Software Engineer and QA Engineer
            while contributing to meaningful software projects.
          </p>
        </div>

      </div>
    </div>
  </div>
</section>
 
{/* Skills Section */}
<section id="skills" className="bg-[#090b16] px-6 py-24">
  <div className="mx-auto max-w-7xl">

    <div className="mb-14 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
        What I Can Do
      </p>
      <h2 className="text-4xl font-bold md:text-5xl">
        My <span className="text-purple-400">Technical Skills</span>
      </h2>
      <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
        Technologies and skills I use to develop applications
        and ensure software quality.
      </p>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

      {/* Frontend */}
      <div className="rounded-2xl border border-white/10 bg-[#111426] p-7 transition hover:-translate-y-2 hover:border-purple-500/60">
        <h3 className="mb-6 text-xl font-bold text-purple-400">
          Frontend Development
        </h3>
        {["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"].map((skill) => (
          <div key={skill} className="mb-4 flex items-center gap-3 text-gray-300">
            <span className="h-2 w-2 rounded-full bg-purple-400"></span>
            {skill}
          </div>
        ))}
      </div>

      {/* Programming */}
      <div className="rounded-2xl border border-white/10 bg-[#111426] p-7 transition hover:-translate-y-2 hover:border-purple-500/60">
        <h3 className="mb-6 text-xl font-bold text-purple-400">
          Programming
        </h3>
        {["C#", "Java", "ASP.NET Core", "OOP", "Problem Solving"].map((skill) => (
          <div key={skill} className="mb-4 flex items-center gap-3 text-gray-300">
            <span className="h-2 w-2 rounded-full bg-purple-400"></span>
            {skill}
          </div>
        ))}
      </div>

      {/* Database */}
      <div className="rounded-2xl border border-white/10 bg-[#111426] p-7 transition hover:-translate-y-2 hover:border-purple-500/60">
        <h3 className="mb-6 text-xl font-bold text-purple-400">
          Database
        </h3>
        {["SQL", "Oracle", "PL/SQL", "SQL Server", "Oracle APEX"].map((skill) => (
          <div key={skill} className="mb-4 flex items-center gap-3 text-gray-300">
            <span className="h-2 w-2 rounded-full bg-purple-400"></span>
            {skill}
          </div>
        ))}
      </div>

      {/* QA */}
      <div className="rounded-2xl border border-white/10 bg-[#111426] p-7 transition hover:-translate-y-2 hover:border-purple-500/60">
        <h3 className="mb-6 text-xl font-bold text-purple-400">
          QA & Testing
        </h3>
        {["Manual Testing", "Test Case Design", "Bug Reporting", "SDLC / STLC", "UI/UX Principles"].map((skill) => (
          <div key={skill} className="mb-4 flex items-center gap-3 text-gray-300">
            <span className="h-2 w-2 rounded-full bg-purple-400"></span>
            {skill}
          </div>
        ))}
      </div>

    </div>
  </div>
</section>

{/* Projects Section */}
<section id="projects" className="bg-[#0d1020] px-6 py-24">
  <div className="mx-auto max-w-7xl">

    <div className="mb-14 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
        My Recent Work
      </p>
      <h2 className="text-4xl font-bold md:text-5xl">
        Featured <span className="text-purple-400">Projects</span>
      </h2>
      <p className="mt-5 text-gray-400">
        Some of the projects I have developed during my academic journey.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {/* MarineCare */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17172a] transition hover:-translate-y-2 hover:border-purple-500/60">
        <div className="flex h-48 items-center justify-center bg-gradient-to-br from-purple-900 to-blue-950">
          <img
             src="/marinecare.png"
             alt="MarineCare Management System"
             className="h-48 w-full object-cover"
          />
        </div>
        <div className="p-7">
          <p className="mb-3 text-sm font-semibold text-purple-400">
            ASP.NET Core MVC
          </p>
          <h3 className="mb-3 text-xl font-bold">MarineCare</h3>
          <p className="mb-5 leading-7 text-gray-400">
            A web-based management system designed to manage ships
            and equipment efficiently.
          </p>
          <div className="flex flex-wrap gap-2">
            {["C#", ".NET 8", "SQL Server", "MVC"].map((item) => (
              <span key={item} className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Hotel Management */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17172a] transition hover:-translate-y-2 hover:border-purple-500/60">
        <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-900 to-purple-950">
          <div className="h-48 overflow-hidden">
            <img
                src="/hotel-management.png"
                alt="Hotel Management System"
                className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="p-7">
          <p className="mb-3 text-sm font-semibold text-purple-400">
            Desktop Application
          </p>
          <h3 className="mb-3 text-xl font-bold">Hotel Management System</h3>
          <p className="mb-5 leading-7 text-gray-400">
            A Windows Forms application developed to manage
            hotel-related information and operations.
          </p>
          <div className="flex flex-wrap gap-2">
            {["C#", "Windows Forms", "LocalDB"].map((item) => (
              <span key={item} className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Student Management */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17172a] transition hover:-translate-y-2 hover:border-purple-500/60">
        <div className="flex h-48 items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-950">
          

    {/* Student Management Demo Video */}
    <div className="h-48 overflow-hidden rounded-t-2xl bg-black">
         <iframe
             className="h-full w-full"
             src="https://www.youtube.com/embed/mxcSbL7_c0A"
             title="Student Management System Demo"
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
             referrerPolicy="strict-origin-when-cross-origin"
             allowFullScreen
          />
    </div>


        </div>
        <div className="p-7">
          <p className="mb-3 text-sm font-semibold text-purple-400">
            Database Application
          </p>
          <h3 className="mb-3 text-xl font-bold">Student Management System</h3>
          <p className="mb-5 leading-7 text-gray-400">
            A student management project developed using
            Oracle APEX and Oracle REST Data Services.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Oracle APEX", "SQL", "ORDS"].map((item) => (
              <span key={item} className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

{/* Education & Achievements Section */}
<section id="education" className="bg-[#090b16] px-6 py-24">
  <div className="mx-auto max-w-7xl">

    <div className="mb-14 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
        My Journey
      </p>
      <h2 className="text-4xl font-bold md:text-5xl">
        Education & <span className="text-purple-400">Achievements</span>
      </h2>
    </div>

    <div className="grid gap-10 md:grid-cols-2">

      {/* Education */}
      <div>
        <h3 className="mb-7 flex items-center gap-3 text-2xl font-bold">
          <span className="text-purple-400">🎓</span> Education
        </h3>

        <div className="rounded-2xl border border-white/10 bg-[#17172a] p-7">
          <p className="mb-3 text-sm font-semibold text-purple-400">
            Undergraduate
          </p>
          <h4 className="mb-3 text-xl font-bold">
            Bachelor of Technology Software Technology (B.Tech)
          </h4>
          <p className="mb-3 text-gray-300">
            University of Vocational Technology-Rathmalana
          </p>
          <p className="leading-7 text-gray-400">
            Specialization: Software Technology
            <br />
            Field: Information Technology
            <br />
            Status: Currently Following
          </p>
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h3 className="mb-7 flex items-center gap-3 text-2xl font-bold">
          <span className="text-purple-400">🏆</span> Achievements
        </h3>

        <div className="rounded-2xl border border-white/10 bg-[#17172a] p-7">
          <p className="mb-3 text-sm font-semibold text-purple-400">
            June 2026
          </p>
          <h4 className="mb-3 text-xl font-bold">
            TopWeb.lk Website Award (Team Work)
          </h4>
          <p className="mb-4 leading-7 text-gray-400">
            Contributed as a member of the University website
            QA team. The university website received recognition
            as the Best Website and won a TopWeb.lk award.
          </p>
          <span className="inline-block rounded-full bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            Website Quality Assurance
          </span>
        </div>
      </div>

    </div>
  </div>
</section>

{/* Contact Section */}
<section id="contact" className="bg-[#0d1020] px-6 py-24">
  <div className="mx-auto max-w-5xl">

    <div className="mb-12 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
        Get In Touch
      </p>
      <h2 className="text-4xl font-bold md:text-5xl">
        Contact <span className="text-purple-400">Me</span>
      </h2>
      <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
        I am open to internship opportunities in Software Engineering
        and Quality Assurance. Feel free to get in touch!
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-2">

      <a
        href="mailto:your-email@gmail.com"
        className="rounded-2xl border border-white/10 bg-[#17172a] p-7 transition hover:border-purple-500"
      >
        <Mail className="mb-4 text-purple-400" size={28} />
        <h3 className="mb-2 text-lg font-bold">Email</h3>
        <p className="text-gray-400">sulochanadayananda5@gmail.com</p>
      </a>

      <a
        href="https://github.com/sulochanasewwandi"
        target="_blank"
        rel="noreferrer"
        className="rounded-2xl border border-white/10 bg-[#17172a] p-7 transition hover:border-purple-500"
      >
        <FaGithub className="mb-4 text-purple-400" size={28} />
        <h3 className="mb-2 text-lg font-bold">GitHub</h3>
        <p className="text-gray-400">View My Projects</p>
      </a>

    </div>

    <div className="mt-10 text-center">
      <a
        href="https://www.linkedin.com/in/sewwandi-sulochana-293684459/"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-8 py-4 font-semibold transition hover:bg-purple-500"
      >
         Let's Connect <ArrowUpRight size={18} />
      </a>
    </div>

  </div>
</section>

{/* Footer */}
<footer className="border-t border-white/10 bg-[#090b16] px-6 py-8">
  <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">

    <a href="#home" className="text-xl font-bold">
      SULOCHANA<span className="text-purple-400"></span>
    </a>

    <p className="text-center text-sm text-gray-500">
      © {new Date().getFullYear()} Sulochana Sewwandi. All rights reserved.
    </p>

    <a href="#home" className="text-sm text-purple-400 hover:text-purple-300">
      Back to Top ↑
    </a>

  </div>
</footer>

    </main>
  );
}

export default App;
