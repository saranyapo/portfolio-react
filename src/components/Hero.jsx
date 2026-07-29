import profile from "../assets/profile.jpeg";
function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-r from-blue-700 to-cyan-500 text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <div>

          <p className="text-xl mb-3">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold mb-4">
            Saranya P O
          </h1>

          <h2 className="text-3xl mb-6">
            MCA Student | Always Learning and Growing
          </h2>

          <p className="text-lg leading-8">
            Passionate about Web Development, Artificial Intelligence,
            Python and building real-world software solutions.
          </p>

          <a
            href="#projects"
            className="inline-block mt-8 bg-white text-blue-700 font-semibold px-8 py-3 rounded-full hover:bg-gray-200 transition"
          >
            View My Projects
          </a>

        </div>

        <div className="flex justify-center">

          <img src={profile} alt="Saranya P O"
                className="w-72 h-72 rounded-full object-cover shadow-2xl border-4 border-white"
        />

        </div>

      </div>
    </section>
  );
}

export default Hero;