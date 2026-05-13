function Projects() {
  const projects = [
    {
      title: "Healthcare Website",
      category: "Medical Platform",
      description:
        "Responsive healthcare management website with appointment booking features.",
    },
    {
      title: "Ecommerce Store",
      category: "Online Shopping",
      description:
        "Modern ecommerce storefront with product listings and optimized UI.",
    },
    {
      title: "Construction Company",
      category: "Business Website",
      description:
        "Professional company website designed for client engagement and branding.",
    },
  ]

  return (
    <section id="projects" className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Featured Projects
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Explore some of our latest responsive business solutions.
          </p>
        </div>

        {/* Project Cards */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              className="bg-white rounded-2xl overflow-hidden shadow-md 
              hover:shadow-2xl hover:-translate-y-2 transition 
              duration-300"
            >

              {/* Image Placeholder */}
              <div className="h-56 bg-blue-600 flex items-center justify-center">
                <h3 className="text-white text-2xl font-bold">
                  Project Preview
                </h3>
              </div>

              {/* Content */}
              <div className="p-8">

                <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium">
                  {project.category}
                </span>

                <h3 className="mt-5 text-2xl font-bold text-gray-900">
                  {project.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-relaxed">
                  {project.description}
                </p>

                <button className="mt-6 text-blue-600 font-semibold hover:text-blue-800">
                  View Project →
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects