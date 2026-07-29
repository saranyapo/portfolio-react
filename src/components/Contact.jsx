function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-600 mb-10">
          Contact Me
        </h2>

        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">

          <h3 className="text-2xl font-semibold mb-6">
            Let's Connect
          </h3>

          <div className="space-y-4 text-lg">

            <p>
              📧
              <a
                href="mailto:saranya.po2004@gmail.com"
                className="text-blue-600 hover:underline ml-2"
              >
                saranya.po2004@gmail.com
              </a>
            </p>

            <p>
              📱
              <a
                href="tel:+919497407543"
                className="text-blue-600 hover:underline ml-2"
              >
                +91 9497407543
              </a>
            </p>

            <p>
              💼
              <a
                href="https://linkedin.com/in/saranya-p-o"
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline ml-2"
              >
                linkedin.com/in/saranya-p-o
              </a>
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;