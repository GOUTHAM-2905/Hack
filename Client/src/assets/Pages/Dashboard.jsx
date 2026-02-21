const Dashboard = () => {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">

      {/* Background Blur Layer */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492724441997-5dc865305da7')] bg-cover bg-center opacity-20 blur-2xl"></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Navbar */}
      <nav className="relative z-20 flex justify-between items-center px-10 py-6">
        <h1 className="text-2xl font-bold text-white">
          KARIM<span className="text-gray-300">Saab</span>
        </h1>

        <div className="space-x-4">
          {["LOGIN", "HOME", "ABOUT", "CONTACT"].map((item) => (
            <button
              key={item}
              className="px-5 py-2 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition"
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      {/* Center Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center min-h-[70vh]">

        <h1 className="text-4xl md:text-6xl font-bold text-white">
          <span className=" px-4 py-2 rounded">
            Got an Idea? Let’s Talk!
          </span>
        </h1>

        <button className="mt-10 px-10 py-4 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition">
          START EXPERIENCE
        </button>

      </div>

      {/* Bottom Links */}
      <div className="absolute bottom-6 left-6 text-white text-sm">
        LINKEDIN
      </div>

      <div className="absolute bottom-6 right-6 text-white text-sm">
        DRIBBBLE
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-gray-400 text-sm">
        (Don’t like forms?)
        <br />
        HELLO@KARIM-SAAB.COM
      </div>

    </div>
  );
};

export default Dashboard;