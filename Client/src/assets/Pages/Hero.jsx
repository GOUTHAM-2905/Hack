import React from "react";
import SearchBar from "../Components/SearchBar";

const Hero = () => {
  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-yellow-900 via-purple-900 to-teal-800 overflow-hidden">

      {/* Background Glow Effect */}
      <div className="absolute w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-30 top-20 left-20 animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-30 bottom-20 right-20 animate-pulse"></div>

      {/* Navbar */}
      <nav className="absolute top-0 w-full flex justify-between items-center px-10 py-6 z-20">
        <h1 className="text-3xl font-bold text-white tracking-wider">
          HACK
        </h1>

        <div className="space-x-4 hidden md:flex">
          {["Home", "Work", "About", "Contact"].map((item) => (
            <button
              key={item}
              className="px-5 py-2 rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition duration-300"
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      {/* Center Content */}
      <div className="flex flex-col items-center justify-center text-center px-6 flex-1 z-10">

        {/* Animated Glass Ball */}
        <div className="w-56 h-56 rounded-full bg-gradient-to-tr from-blue-500 via-pink-500 to-red-500 blur-xl opacity-70 mb-12 animate-pulse"></div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-semibold text-white leading-tight max-w-4xl">
          Hey, I'm <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-blue-400">
            Nathalie!
          </span>
          <br />
          What can I do for you today?
        </h1>

        {/* Service Buttons */}
        <div className="mt-12 flex flex-wrap gap-6 justify-center max-w-5xl">
          {[
            "Full Website",
            "Creative Direction",
            "Product Design",
            "Web Development",
            "Consulting & Strategy",
          ].map((btn) => (
            <button
              key={btn}
              className="px-6 py-3 rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition duration-300"
            >
              {btn}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="mt-12 w-full flex justify-center">
          <SearchBar />
        </div>

      </div>
    </div>
  );
};

export default Hero;