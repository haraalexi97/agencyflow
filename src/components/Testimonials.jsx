function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Healthcare Manager",
      review:
        "AgencyFlow completely transformed our business website with a modern and responsive design.",
    },
    {
      name: "Michael Brown",
      role: "Ecommerce Founder",
      review:
        "The platform helped us improve customer engagement and online sales significantly.",
    },
    {
      name: "David Wilson",
      role: "Construction Director",
      review:
        "Professional UI, smooth experience, and excellent performance across all devices.",
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            What Clients Say
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Trusted by businesses across multiple industries.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">

          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              data-aos="fade-right"
              className="bg-gray-100 p-8 rounded-2xl shadow-md 
              hover:shadow-xl transition 
              duration-300"
            >

              {/* Stars */}
              <div className="flex gap-1 text-yellow-500 text-xl">
                ★ ★ ★ ★ ★
              </div>

              {/* Review */}
              <p className="mt-6 text-gray-600 leading-relaxed">
                "{testimonial.review}"
              </p>

              {/* User */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-900">
                  {testimonial.name}
                </h3>

                <p className="text-gray-500">
                  {testimonial.role}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Testimonials