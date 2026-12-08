import { motion as Motion } from "framer-motion";
import { profile } from "../data";
import { FaEnvelope, FaFolderOpen } from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <>
      <section
        id="home"
        className="relative max-w-6xl mx-auto px-2 sm:px-8 pt-4 pb-12 lg:py-20
                   grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-16 items-center"
      >
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center lg:order-2"
        >
          <div
            className="w-52 sm:w-64 lg:w-72 aspect-[4/5] p-1 rounded-t-[6.5rem] sm:rounded-t-[8rem] lg:rounded-t-[9rem] rounded-b-3xl
                       bg-gradient-to-b from-teal-400 via-blue-400 to-purple-500
                       shadow-2xl shadow-blue-500/20"
          >
            <img
              src={profile.foto}
              alt={profile.nama}
              className="w-full h-full object-cover object-[68%_50%] rounded-t-[6.25rem] sm:rounded-t-[7.75rem] lg:rounded-t-[8.75rem] rounded-b-[1.25rem]"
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
            className="mt-1 text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-tight
                       bg-gradient-to-r from-teal-400 via-blue-400 to-purple-500
                       bg-clip-text text-transparent"
          >
            {profile.nama}
          </h1>
          <p className="mt-3 text-xl sm:text-2xl font-semibold text-white">
            Fullstack Developer
          </p>

          <p className="mt-4 text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
            Lulusan D3 Manajemen Informatika yang membangun aplikasi web dari
            antarmuka hingga database, menggunakan ReactJS di frontend serta
            ASP.NET Core atau Node.js di backend. Terbuka untuk posisi
            Fullstack, Frontend, maupun Backend Developer.
          </p>

          <dl
            className="mt-6 max-w-xl mx-auto lg:mx-0 text-left rounded-2xl
                       border border-white/10 bg-white/5 divide-y divide-white/10"
          >
            {[
              ["Frontend", "ReactJS, JavaScript, HTML, CSS, Tailwind CSS"],
              ["Backend", "C#, ASP.NET Core, Node.js, Express.js"],
              ["Database", "MySQL, SQL Server, PostgreSQL"],
            ].map(([bidang, teknologi]) => (
              <div key={bidang} className="flex gap-3 px-4 py-3 text-xs sm:text-sm">
                <dt className="w-20 shrink-0 font-semibold text-teal-300">{bidang}</dt>
                <dd className="text-gray-200">{teknologi}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <Link
              to="/projects"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-teal-500 to-blue-500
                         text-white font-semibold flex items-center justify-center gap-2
                         hover:brightness-110 transition"
            >
              <FaFolderOpen />
              Lihat Proyek
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full border border-white/20 text-gray-200
                         flex items-center justify-center gap-2
                         hover:bg-white/10 hover:border-teal-400 transition"
            >
              <FaEnvelope className="text-teal-300" />
              Hubungi Saya
            </Link>
          </div>
        </Motion.div>
      </section>

      <section
        id="about"
        className="relative px-6 sm:px-8 py-16 sm:py-20 lg:py-24 max-w-3xl mx-auto"
      >
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute top-10 left-1/4 w-52 sm:w-64 md:w-72 lg:w-80 
                       h-52 sm:h-64 md:h-72 lg:h-80 bg-teal-500/40 
                       rounded-full blur-2xl animate-pulse"
          />

          <div
            className="absolute bottom-10 right-1/4 w-52 sm:w-64 md:w-72 lg:w-80 
                       h-52 sm:h-64 md:h-72 lg:h-80 bg-purple-500/40 
                       rounded-full blur-2xl animate-pulse delay-200"
          />

          <div
            className="absolute inset-0 bg-gradient-to-r 
                       from-slate-900/20 via-slate-800/10 to-slate-900/20 
                       backdrop-blur-[2px]"
          />
        </div>

        <Motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold mb-6 
                       bg-gradient-to-r from-teal-400 to-blue-400 
                       bg-clip-text text-transparent"
          >
            About Me
          </h2>

          <p className="text-gray-200 leading-relaxed mb-4 text-base sm:text-lg">
            Hi! Saya <span className="text-teal-300">{profile.nama}</span>,
            lulusan{" "}
            <span className="text-sky-300">D3 Manajemen Informatika</span> dari{" "}
            <span className="text-indigo-300">
              Universitas Nasional Pasim Bandung
            </span>{" "}
            dan penerima{" "}
            <span className="text-purple-300">
              Beasiswa Pemberdayaan Umat Berkelanjutan (PUB) Angkatan 22
            </span>
            . Selama masa pendidikan hingga pengalaman kerja, saya memperoleh
            pengalaman melalui pelatihan, proyek, organisasi, magang, serta
            berbagai peran yang melibatkan pekerjaan teknis maupun pelayanan.
          </p>

          <p className="text-gray-400 leading-relaxed text-base sm:text-lg">
            Pengalaman saya mencakup{" "}
            <span className="text-teal-300">
              pengembangan dan pengujian sistem, dokumentasi, pelayanan
              informasi, administrasi, serta koordinasi pekerjaan
            </span>
            . Saya juga pernah menjalani peran sebagai{" "}
            <span className="text-sky-300">
              Software Development Intern, Front Office, dan Instruktur
            </span>
            , sehingga terbiasa bekerja dengan sistem sekaligus berkomunikasi
            dengan pengguna maupun tim. Di bidang teknis, saya memiliki
            pengalaman menggunakan{" "}
            <span className="text-indigo-300">
              C#, ASP.NET Core MVC, Entity Framework, LINQ, REST API, ReactJS,
              JavaScript, HTML, CSS, Tailwind CSS, MySQL, dan SQL Server
            </span>
            .
          </p>
        </Motion.div>
      </section>
    </>
  );
}