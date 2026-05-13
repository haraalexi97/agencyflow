import {
    Mail,
    Phone,
    MapPin,
} from "lucide-react";
function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Contact Us
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Let’s build something amazing together.
          </p>
        </div>

        {/* Content */}
        <div className="mt-16 grid md:grid-cols-2 gap-12">

          {/* Left Side */}
          <div className="space-y-8">

            <div className="flex items-center gap-3">
                <Mail className="text-blue-600" />
                <h3 className="text-2xl font-semibold text-gray-900">
                Email
                </h3>

              <p className="mt-2 text-gray-600">
                contact@agencyflow.com
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-blue-600" />
              <h3 className="text-2xl font-semibold text-gray-900">
                Phone
              </h3>

              <p className="mt-2 text-gray-600">
                +91 98765 43210
              </p>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-blue-600" />
              <h3 className="text-2xl font-semibold text-gray-900">
                Location
              </h3>

              <p className="mt-2 text-gray-600">
                Chennai, India
              </p>
            </div>

          </div>

          {/* Right Side Form */}
          <div className="bg-white p-8 rounded-2xl shadow-md">

            <form className="space-y-6">

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact