function HomePage() {
  const projects = [
    {
      name: "D & A Convenience Store",
      description:
        "A collaborative website showcasing store products and basic information.",
    },
    {
      name: "E-Storya",
      description:
        "A collaborative complaint platform where students can write their complaints connected to their school.",
    },
    {
      name: "Maxica",
      description:
        "A collaborative music streaming platform where users can browse and play songs.",
    },
  ];

  const skills = [
    "HTML",
    "CSS",
    "Figma",
    "JavaScript",
    "React",
    "Tailwind CSS"
  ];

  return (
    <>
      {/* HERO   */}

      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-8 py-18">

          <div className="max-w-3xl">

            <p className="mt-3 text-4xl font-bold text-slate-800 leading-tight">
              Hello, I'm
            </p>

            <h1 className="mt-3 text-5xl font-bold text-slate-800 leading-tight">
              Nica Jane A. Mosqueda
            </h1>

            <p className="mt-6 text-xl text-slate-600 font-medium">
              Aspiring Web Developer
            </p>

            <p className="mt-6 text-slate-600 leading-8 text-lg">
              I aim to grow into a full-stack developer and eventually build apps
              that make a positive impact in people’s lives.
            </p>

            <div className="flex gap-5 mt-10">

              <a
                href="#projects"
                className="bg-gray-600 hover:bg-gray-800 transition text-white px-7 py-3 rounded-lg"
              >
                View Projects
              </a>

              <button className="border border-gray-600 text-gray-700 hover:bg-gray-700 hover:text-white transition px-7 py-3 rounded-lg">
                Learn More
              </button>

            </div>

          </div>

        </div>
      </section>

      {/* ABOUT */}

      <section className="bg-slate-50 py-13">

        <div className="max-w-4xl mx-auto px-8 text-center">

          <h2 className="text-4xl font-bold text-slate-800">
            About Me
          </h2>

          <p className="mt-8 text-m text-slate-600 leading-7">
            My name is
            <span className="font-semibold">
              {" "}Nica Jane A. Mosqueda
            </span>
            , and I am currently studying Bachelor of Science in
            Information Technology (BSIT). I am continuously improving
            my skills in web development by building projects that help
            me gain experience and enhance my knowledge as an aspiring
            IT professional.
          </p>
          <p className="mt-8 text-m text-slate-600 leading-7">
            Outside of coding, I enjoy writing—it’s where I express my
            thoughts, ideas, and creativity in another form. Whether through
            code or words, I'm always finding new ways to build, tell stories, and connect.</p>

        </div>

      </section>

      {/* SKILLS */}

      <section className="bg-white py-13">

        <div className="max-w-3xl mx-auto mb-10">

          <h2 className="text-4xl font-bold text-center text-slate-800">
            Skills
          </h2>

          <div className="flex flex-wrap justify-center gap-3 mt-10">

            {skills.map((skill) => (

              <span
                key={skill}
                className="bg-white px-3 py-2 rounded-lg shadow text-slate-700 hover:bg-gray-700 hover:text-white transition"
              >
                {skill}
              </span>

            ))}

          </div>

        </div>

      </section>

      {/* PROJECTS */}

      <section id="projects" className="bg-slate-50 py-13">

        <div className="max-w-5xl mx-auto px-8">

          <h2 className="text-4xl font-bold text-center text-slate-800">
            Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            {projects.map((project) => (

              <div
                key={project.name}
                className="rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden bg-white"
              >

                <div className="h-32 bg-gradient-to-r from-gray-700 to-gray-200"></div>

                <div className="p-6">

                  <h3 className="text-2xl font-bold text-slate-800">
                    {project.name}
                  </h3>

                  <p className="mt-4 text-slate-600 leading-7">
                    {project.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


    </>
  );
}

export default HomePage;