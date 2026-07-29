function Education() {
  return (
    <section id="education" className="py-20">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-600 mb-12">
          Education
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">

            <h3 className="text-xl font-bold text-blue-600 mb-3">
              MCA
            </h3>

            <p>APJ Abdul Kalam Technological University</p>

            <p className="text-gray-500">
              2025 – 2027 (Pursuing)
            </p>

          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">

            <h3 className="text-xl font-bold text-blue-600 mb-3">
              BCA
            </h3>

            <p>Kerala University</p>

            <p className="text-gray-500">
              2022 – 2025
            </p>

          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">

            <h3 className="text-xl font-bold text-blue-600 mb-3">
              Higher Secondary
            </h3>

            <p>Computer Science</p>

            <p className="text-gray-500">
              DHSE (2020 – 2022)
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;