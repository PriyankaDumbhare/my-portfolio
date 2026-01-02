import { RevealOnScroll } from "../RevealOnScroll";

export const Projects =() =>{
    return(
        <section 
        id="projects"
        className="min-h-screen flex items-center justify-center py-20"
        >
            <RevealOnScroll>
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                    Featured Projects
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-xl border border-white/10 hover:-translate -y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                        <h3 className="text-xl font-bold mb-2">Carafity Website</h3>
                        <p className="text-gray-400 mb-4">Carafity is an e-commerce website theme used to create online stores, especially for: Wooden products,Handmade items,Bamboo crafts,Home décor,Eco-friendly products
                        </p>
                        <div>
                            {["Html","Css","Bootstrap"].map((tech,key)=>(
                                 <span
                                key={key} 
                                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                                 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                                "
                                >
                                    {tech}

                                </span>
                            ))}
                        </div>

                        <div className="flex justfy-between items-center">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4">View Project ➜</a>
                        </div>
                    </div>
                    <div className="p-6 rounded-xl border border-white/10 hover:-translate -y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                        <h3 className="text-xl font-bold mb-2">Binso Website</h3>
                        <p className="text-gray-400 mb-4">Binso is a modern, professional website template designed for digital agencies, corporate businesses, startups, and service-based companies.
                        </p>
                        <div>
                            {["Html","Css","Bootstrap"].map((tech,key)=>(
                                 <span
                                key={key} 
                                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                                 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                                "
                                >
                                    {tech}

                                </span>
                            ))}
                        </div>

                        <div className="flex justfy-between items-center">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4">View Project ➜</a>
                        </div>
                    </div>
                    <div className="p-6 rounded-xl border border-white/10 hover:-translate -y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                        <h3 className="text-xl font-bold mb-2">Portfolio</h3>
                        <p className="text-gray-400 mb-4">A portfolio website is a personal online space where you showcase your skills, projects, achievements, and professional experience. It acts like a digital resume that allows visitors—such as recruiters, clients, or collaborators—to see your work in an organized and visually appealing way. A portfolio website usually includes sections like “About Me,” “Projects,” “Skills,” and “Contact,” helping you present what you can do and how you work.
                        </p>
                        <div>
                            {["Html","Css","Bootstrap"].map((tech,key)=>(
                                 <span
                                key={key} 
                                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                                 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                                "
                                >
                                    {tech}

                                </span>
                            ))}
                        </div>

                        <div className="flex justfy-between items-center">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4">View Project ➜</a>
                        </div>
                    </div>
                    <div className="p-6 rounded-xl border border-white/10 hover:-translate -y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                        <h3 className="text-xl font-bold mb-2">Netflix Clone</h3>
                        <p className="text-gray-400 mb-4">A Netflix Clone is a web application that replicates the core design and functionality of Netflix, allowing users to browse movies, view details, and stream video content. The main goal of this project is to understand how modern streaming platforms work by building features like dynamic movie listings, responsive UI, user authentication, and API integration.
                        </p>
                        <div>
                            {["Html","Css","Bootstrap"].map((tech,key)=>(
                                 <span
                                key={key} 
                                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                                 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                                "
                                >
                                    {tech}

                                </span>
                            ))}
                        </div>

                        <div className="flex justfy-between items-center">
                            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors my-4">View Project ➜</a>
                        </div>
                    </div>

                </div>
            </div>
            </RevealOnScroll>

        </section>
    );
};