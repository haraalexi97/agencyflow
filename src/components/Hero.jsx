function Hero() {
    return (
        <section id="home" className="bg-gray-100 min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center"> 

                {/* Left content*/}
                <div>
                    <h1 className="text-5xl md:text-6xl font-bold text-grey-900 leading-tight">
                        Build Modern Websites For Real Businesses
                    </h1>
                    <p className="mt-6 text-lg text-gray-600">
                        AgencyFlow helps companies manage websites, ecommerce stores, and digital experiences with modern responsive solutions.
                    </p>

                    <div className="mt-8 flex gap-4">
                        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">Get started</button>
                        <button className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-gray-200 transition">View Projects</button>
                    </div>
                </div>

                {/*Right Content*/}
                <div className="flex justify-center">
                    <div className="w-full h-[400px] bg-blue-600 rounded-3xl shadow-2xl flex items-center justify-center">
                        <h2 className="text-white text-3xl font-bold">Business Dashboard</h2>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero