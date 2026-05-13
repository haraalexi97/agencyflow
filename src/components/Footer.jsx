function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid md:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-blue-500">
              AgencyFlow
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">
              Modern business solutions for responsive websites,
              ecommerce platforms, and digital experiences.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Services</li>
              <li className="hover:text-white cursor-pointer">Projects</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Services
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>Web Development</li>
              <li>Ecommerce Solutions</li>
              <li>SEO Optimization</li>
              <li>UI/UX Design</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Connect
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer">
                LinkedIn
              </li>

              <li className="hover:text-white cursor-pointer">
                GitHub
              </li>

              <li className="hover:text-white cursor-pointer">
                Instagram
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-500">
          © 2026 AgencyFlow. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

export default Footer