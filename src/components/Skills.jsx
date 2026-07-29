function Skills() {

  const skills = [
    "Python",
    "HTML",
    "CSS",
    "SQL",
  ];

  return (
    <section id="skills" className="py-20 bg-gray-100">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-600 mb-12">
          Technical Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {skills.map((skill) => (

            <div
              key={skill}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl py-6 text-center font-semibold shadow-lg hover:scale-105 transition duration-300"
            >
              {skill}
            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;