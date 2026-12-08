import { motion as Motion } from "framer-motion";
import { profile } from "../data";
import {
  FaEnvelope,
  FaFolderOpen,
  FaGraduationCap,
  FaCode,
  FaBriefcase,
  FaUsers,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Hero() {
  const highlights = [
    {
      icon: <FaGraduationCap />,
      title: "Education",
      description: "D3 Manajemen Informatika",
    },
    {
      icon: <FaBriefcase />,
      title: "Experience",
      description: "Software Development & Professional Experience",
    },
    {
      icon: <FaCode />,
      title: "Development",
      description: "Frontend, Backend & Database",
    },
    {
      icon: <FaUsers />,
      title: "Work Style",
      description: "Independent & Team Collaboration",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section
        id="home"
        className="relative max-w-7xl mx-auto min-h-[calc(100svh-5rem)]
                   px-6 sm:px-8 py-10 lg:py-12
                   grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]
                   gap-10 lg:gap-14 items-center"
      >
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center lg:order-2"
        >
          <div
            className="relative w-52 sm:w-64 lg:w-80 xl:w-96 aspect-[4/5]
                       rounded-t-[6.5rem] sm:rounded-t-[8rem] lg:rounded-t-[10rem] xl:rounded-t-[12rem] rounded-b-3xl
                       bg-gradient-to-b from-teal-400 via-blue-400 to-purple-500
                       shadow-2xl shadow-blue-500/20"
          >
            <img
              src={profile.foto}
              alt={profile.nama}
              className="absolute top-1 left-1 w-[calc(100%-0.5rem)] h-[calc(100%-0.5rem)] object-cover object-top
                         rounded-t-[6.25rem] sm:rounded-t-[7.75rem] lg:rounded-t-[9.75rem] xl:rounded-t-[11.75rem] rounded-b-[1.25rem]"
            />
          </div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-center lg:text-left lg:order-1"
        >
          <p className="text-gray-300 text-base sm:text-xl">Halo, saya</p>

          <h1
            className="mt-1 text-4xl sm:text-5xl xl:text-6xl
                       font-extrabold leading-tight
                       bg-gradient-to-r from-teal-400 via-blue-400
                       to-purple-500 bg-clip-text text-transparent"
          >
            {profile.nama}
          </h1>

          <p className="mt-3 text-xl sm:text-2xl font-semibold text-white">
            Fullstack Developer
          </p>

          <p
            className="mt-4 text-gray-300 text-sm sm:text-base
                        leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            Lulusan D3 Manajemen Informatika yang membangun aplikasi web dari
            antarmuka hingga database, menggunakan ReactJS di frontend serta
            ASP.NET Core atau Node.js di backend. Terbuka untuk posisi
            Fullstack, Frontend, maupun Backend Developer.
          </p>

          <dl
            className="mt-6 max-w-xl mx-auto lg:mx-0 text-left
                       rounded-2xl border border-white/10
                       bg-white/5 divide-y divide-white/10"
          >
            {[
              ["Frontend", "ReactJS, JavaScript, HTML, CSS, Tailwind CSS"],
              ["Backend", "C#, ASP.NET Core, Node.js, Express.js"],
              ["Database", "MySQL, SQL Server, PostgreSQL"],
            ].map(([bidang, teknologi]) => (
              <div
                key={bidang}
                className="flex gap-3 px-4 py-3 text-xs sm:text-sm"
              >
                <dt className="w-20 shrink-0 font-semibold text-teal-300">
                  {bidang}
                </dt>
                <dd className="text-gray-200">{teknologi}</dd>
              </div>
            ))}
          </dl>

          <div
            className="mt-7 flex flex-col sm:flex-row gap-3
                       justify-center lg:justify-start"
          >
            <Link
              to="/projects"
              className="px-6 py-3 rounded-full
                         bg-gradient-to-r from-teal-500 to-blue-500
                         text-white font-semibold flex items-center
                         justify-center gap-2 hover:brightness-110 transition"
            >
              <FaFolderOpen />
              Lihat Proyek
            </Link>

            <Link
              to="/contact"
              className="px-6 py-3 rounded-full border border-white/20
                         text-gray-200 flex items-center justify-center
                         gap-2 hover:bg-white/10 hover:border-teal-400 transition"
            >
              <FaEnvelope className="text-teal-300" />
              Hubungi Saya
            </Link>
          </div>
        </Motion.div>
      </section>

      {/* ABOUT ME */}
      <section
        id="about"
        className="relative overflow-hidden px-6 sm:px-8
                   py-14 sm:py-16 lg:py-20"
      >
        {/* Background Glow */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div
            className="absolute top-10 left-10 w-64 h-64
                       bg-teal-500/15 rounded-full blur-[100px]"
          />
          <div
            className="absolute bottom-0 right-10 w-72 h-72
                       bg-purple-500/15 rounded-full blur-[110px]"
          />
        </div>

        <div className="max-w-6xl mx-auto">
          <Motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            {/* Section Heading */}
            <div className="mb-9">
              <p
                className="text-sm font-semibold tracking-[0.25em]
                           uppercase text-teal-400 mb-2"
              >
                Get to know me
              </p>

              <h2
                className="text-3xl sm:text-4xl font-bold
                           bg-gradient-to-r from-teal-400 to-blue-400
                           bg-clip-text text-transparent"
              >
                About Me
              </h2>

              <div
                className="mt-3 w-16 h-1 rounded-full
                              bg-gradient-to-r from-teal-400 to-blue-500"
              />
            </div>

            {/* About Content */}
            <div
              className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr]
                            gap-6 lg:gap-8 items-stretch"
            >
              {/* Description */}
              <div
                className="rounded-2xl border border-white/10
                           bg-white/[0.04] backdrop-blur-md
                           p-6 sm:p-8"
              >
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-5">
                  Hello, I'm {profile.nama}
                </h3>

                <p className="text-gray-300 leading-relaxed text-sm sm:text-base mb-5">
                  Saya memiliki latar belakang pendidikan{" "}
                  <span className="text-sky-300 font-medium">
                    D3 Manajemen Informatika
                  </span>{" "}
                  dari Universitas Nasional Pasim Bandung dan merupakan penerima{" "}
                  <span className="text-purple-300 font-medium">
                    Beasiswa Pemberdayaan Umat Berkelanjutan (PUB) Angkatan 22
                  </span>
                  . Pengalaman saya diperoleh melalui pelatihan, proyek,
                  organisasi, magang, serta berbagai peran profesional.
                </p>

                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                  Saya memiliki pengalaman dalam pengembangan dan pengujian
                  sistem, dokumentasi, pelayanan informasi, administrasi, serta
                  koordinasi pekerjaan. Pernah menjalani peran sebagai{" "}
                  <span className="text-teal-300 font-medium">
                    Software Development Intern, Front Office, dan Instruktur
                  </span>
                  , yang memberikan pengalaman dalam pekerjaan teknis maupun
                  komunikasi dengan pengguna dan tim.
                </p>

                <div className="mt-7 pt-5 border-t border-white/10">
                  <p className="text-sm font-semibold text-gray-200 mb-3">
                    Technologies I have worked with
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "C#",
                      "ASP.NET Core MVC",
                      "Entity Framework",
                      "LINQ",
                      "Blazor",
                      "REST API",
                      "ReactJS",
                      "JavaScript",
                      "HTML",
                      "CSS",
                      "Tailwind CSS",
                      "MySQL",
                      "SQL Server",
                      "PostgreSQL",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg
                                   text-xs sm:text-sm text-teal-200
                                   bg-teal-400/10 border border-teal-400/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div
                className="grid grid-cols-1 sm:grid-cols-2
                              lg:grid-cols-1 gap-4"
              >
                {highlights.map((item, index) => (
                  <Motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="rounded-2xl border border-white/10
                               bg-white/[0.04] backdrop-blur-md
                               p-5 flex items-start gap-4
                               hover:border-teal-400/40
                               hover:bg-white/[0.07] transition duration-300"
                  >
                    <div
                      className="w-11 h-11 shrink-0 rounded-xl
                                 flex items-center justify-center
                                 text-teal-300 text-lg
                                 bg-gradient-to-br from-teal-400/20
                                 to-blue-500/20 border border-teal-400/20"
                    >
                      {item.icon}
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Motion.div>
                ))}
              </div>
            </div>
          </Motion.div>
        </div>
      </section>
    </>
  );
}
