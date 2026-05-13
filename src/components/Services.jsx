import {
    Globe,
    ShoppingCart,
    BarChart3,
} from "lucide-react";
function Services() {
    const servicces = [
        {
            title: "Website Development",
            description: "Modern responsive websites built using the latest frontend technologies.",
            icon: <Globe size={40} />,
        },
        {
            title: "Ecommerce Solutions",
            description: "Professional online stores with optimized user experience and performance.",
            icon: <ShoppingCart size={40} />,
        },
        {
            title: "SEO & Optimization",
            description: "Improve website visibility, speed, accessibility, and search rankings.",
            icon: <BarChart3 size={40} />,
        },
    ]
    return (
        <section id="services" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                {/*Heading*/}
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-grey-900">Our Services</h2>
                    <p className="mt-4 text-gray-600 text-lg">
                        Solutions designed for modern businesses and growing brands.
                    </p>
                </div>
                {/* Cards */}
                <div className="mt-16 grid md:grid-cols-3 gap-8">
                    {servicces.map((service, index)=>(
                        <div key={index} 
                        data-aos="fade-up"
                        className="bg-gray-100 p-8 rounded-2xl shadow-md 
                        hover:shadow-2xl hover:-translate-y-2 transition 
                        duration-300">
                            <div className="w-14 h-14 bg-blue-600 rounded-xl mb-6">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-semibold text-gray-900">
                                {service.title}
                            </h3>
                            <p className="mt-4 text-gray-600 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section> 
    )
}
export default Services