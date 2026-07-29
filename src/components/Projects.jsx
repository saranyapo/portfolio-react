function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-600 mb-12">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold text-blue-600 mb-4">
              Road Accident Hotspot Detection and Alert System
            </h3>

            <p className="text-gray-700 mb-4">
              Ongoing MCA mini project that identifies accident-prone areas
              using historical accident data, machine learning and geographic
              information to improve road safety.
            </p>

            <p className="font-semibold">
              Technologies:
            </p>

            <p className="text-gray-600">
              Python, Django, MySQL, Pandas, Machine Learning
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold text-blue-600 mb-4">
              Bone Fracture Detection
            </h3>

            <p className="text-gray-700 mb-4">
              AI-based fracture detection system using CNN to analyze
              X-ray images and improve diagnostic accuracy.
            </p>

            <p className="font-semibold">
              Technologies:
            </p>

            <p className="text-gray-600">
              Python, CNN, Deep Learning
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300">
            <h3 className="text-2xl font-bold text-blue-600 mb-4">
              Pesticide Detection
            </h3>

            <p className="text-gray-700 mb-4">
              Flask-based web application with CNN image classification
              for detecting pests and predicting crop damage.
            </p>

            <p className="font-semibold">
              Technologies:
            </p>

            <p className="text-gray-600">
              Python, Flask, CNN
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;