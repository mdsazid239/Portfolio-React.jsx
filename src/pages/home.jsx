import React from "react";
import { Link } from "react-router-dom";
import bg from "../assets/images/background.svg";

export default function Home() {
  return (
    <div
      className="relative w-full min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-200/60"></div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl px-4 sm:px-6 text-center">
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-4">
          Hi, I'm Sazid
        </h1>

        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-800 mb-6 leading-relaxed">
          Software Engineer specializing in full stack web development. I build
          scalable, high-performance applications with clean architecture and
          modern technologies.
        </p>

        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-blue-900 mb-4">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {[
            "React","Node.js","MongoDB","Express","JavaScript",
            "Java","Docker","AWS","Python","SQL","Laravel","Django"
          ].map((skill) => (
            <span
              key={skill}
              className="text-xs sm:text-sm px-3 py-1 rounded-full bg-white/80 text-gray-800 shadow"
            >
              {skill}
            </span>
          ))}
        </div>

        <Link
          to="/card"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-medium shadow-md transition hover:scale-105"
        >
          View My Projects
        </Link>
      </div>
    </div>
  );
}