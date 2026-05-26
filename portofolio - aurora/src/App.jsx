export default function PortfolioWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white font-sans">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md border-b border-gray-800 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold"> Aurora Portofolio</h1>

          <div className="hidden md:flex gap-8">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6"
      >

        {/* FOTO ASLI */}
        <img
          src="/foto-formal.jpeg"
          alt="Aurora"
          className="w-44 h-44 rounded-full object-cover border-4 border-white shadow-2xl mb-6"
        />

        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Halo, Saya{" "}
          <span className="text-gray-300">
            Aurora Laurhen Oktavihanju
          </span>
        </h2>

        <p className="max-w-2xl text-gray-400 text-lg mb-8">
          Social Media Specialist & Creative Designer yang
          fokus membuat konten modern, aesthetic, dan menarik
          untuk digital branding.
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <a
            href="#projects"
            className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition"
          >
            Lihat Portfolio
          </a>

          <a
            href="#contact"
            className="border border-gray-600 px-6 py-3 rounded-2xl hover:bg-white hover:text-black transition"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-10">

          <div>
            <h3 className="text-4xl font-bold mb-6">
              Tentang Saya
            </h3>

            <p className="text-gray-400 leading-relaxed mb-4">
              Saya seorang Social Media Specialist dan
              content creator yang menyukai dunia digital,
              desain visual, dan branding modern.
            </p>

            <p className="text-gray-400 leading-relaxed">
              Menguasai Canva, CapCut, editing dasar,
              serta mengikuti trend media sosial terbaru.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-gray-900 p-6 rounded-3xl border border-gray-800">
              <h4 className="text-3xl font-bold mb-2">20+</h4>
              <p className="text-gray-400">Design Content</p>
            </div>

            <div className="bg-gray-900 p-6 rounded-3xl border border-gray-800">
              <h4 className="text-3xl font-bold mb-2">3+</h4>
              <p className="text-gray-400">Tools Editing</p>
            </div>

            <div className="bg-gray-900 p-6 rounded-3xl border border-gray-800">
              <h4 className="text-3xl font-bold mb-2">100%</h4>
              <p className="text-gray-400">Creative Idea</p>
            </div>

            <div className="bg-gray-900 p-6 rounded-3xl border border-gray-800">
              <h4 className="text-3xl font-bold mb-2">24/7</h4>
              <p className="text-gray-400">Learning</p>
            </div>

          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-gray-950 py-24 px-6">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">
            <h3 className="text-4xl font-bold mb-4">
              My Projects
            </h3>

            <p className="text-gray-400">
              Beberapa desain dan project yang pernah dibuat.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {/* CARD 1 */}
            <div className="bg-black rounded-3xl overflow-hidden border border-gray-800 hover:-translate-y-2 transition">

              <img
                src="/lowongan.jpeg"
                alt="Project"
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <h4 className="text-2xl font-semibold mb-3">
                  Recruitment Design
                </h4>

                <p className="text-gray-400 mb-5">
                  Desain poster hiring modern untuk social media.
                </p>

                <button className="bg-white text-black px-5 py-2 rounded-xl">
                  Detail
                </button>

              </div>
            </div>

            {/* CARD 2 */}
            <div className="bg-black rounded-3xl overflow-hidden border border-gray-800 hover:-translate-y-2 transition">

              <img
                src="https://picsum.photos/600/401"
                alt="Project"
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <h4 className="text-2xl font-semibold mb-3">
                  Social Content
                </h4>

                <p className="text-gray-400 mb-5">
                  Konten aesthetic dan engaging untuk branding.
                </p>

                <button className="bg-white text-black px-5 py-2 rounded-xl">
                  Detail
                </button>

              </div>
            </div>

            {/* CARD 3 */}
            <div className="bg-black rounded-3xl overflow-hidden border border-gray-800 hover:-translate-y-2 transition">

              <img
                src="https://picsum.photos/600/402"
                alt="Project"
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <h4 className="text-2xl font-semibold mb-3">
                  Creative Editing
                </h4>

                <p className="text-gray-400 mb-5">
                  Editing video dan visual content modern.
                </p>

                <button className="bg-white text-black px-5 py-2 rounded-xl">
                  Detail
                </button>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="max-w-4xl mx-auto px-6 py-24"
      >

        <div className="text-center mb-10">
          <h3 className="text-4xl font-bold mb-4">
            Contact Me
          </h3>

          <p className="text-gray-400">
            Tertarik bekerja sama? Hubungi saya.
          </p>
        </div>

        <div className="bg-gray-900 p-8 rounded-3xl border border-gray-800">

          <form className="grid gap-6">

            <input
              type="text"
              placeholder="Nama"
              className="bg-black border border-gray-700 rounded-2xl px-5 py-4 outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              className="bg-black border border-gray-700 rounded-2xl px-5 py-4 outline-none"
            />

            <textarea
              rows="5"
              placeholder="Pesan"
              className="bg-black border border-gray-700 rounded-2xl px-5 py-4 outline-none"
            ></textarea>

            <button className="bg-white text-black py-4 rounded-2xl font-semibold">
              Kirim Pesan
            </button>

          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500">
        © 2026 Aurora Portfolio
      </footer>

    </div>
  );
}