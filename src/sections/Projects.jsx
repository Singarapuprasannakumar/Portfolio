import React from 'react';
import { motion } from 'framer-motion';
import { Github, Folder, ExternalLink } from 'lucide-react';

const ProjectCard = ({ title, tech, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col group border border-gray-100 overflow-hidden"
    >
        <div className="h-3 bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_200%] animate-[gradient_3s_ease_infinite]"></div>
        <div className="p-8 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-purple-50 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <Folder className="text-primary" size={28} />
                </div>
                <div className="flex gap-4">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors">
                        <Github size={22} />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                        <ExternalLink size={22} />
                    </a>
                </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{title}</h3>
            <p className="text-gray-600 mb-6 flex-1 leading-relaxed">
                {description}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto">
                {tech.map((t) => (
                    <span key={t} className="text-xs font-semibold px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full border border-gray-200">
                        {t}
                    </span>
                ))}
            </div>
        </div>
    </motion.div>
);

const Projects = () => {
    const projects = [
        {
            title: "Weather App",
            tech: ["React", "Node.js", "MongoDB", "OpenWeather"],
            description: "Full-stack weather dashboard with real-time analytics. Features persistence using MongoDB and a responsive UI built with Tailwind.",
            delay: 0.1
        },
        {
            title: "Gmail Verifier",
            tech: ["Node.js", "Backend", "Security"],
            description: "Security tool designed to validate Gmail addresses and detect fraudulent IDs. built for high-throughput verification.",
            delay: 0.2
        },
        {
            title: "To-Do List App",
            tech: ["JavaScript", "CRUD", "Local Storage"],
            description: "Smart task manager with drag-and-drop capability, categories, and local storage persistence for data privacy.",
            delay: 0.3
        },
        {
            title: "Registration Form",
            tech: ["HTML5", "CSS3", "JavaScript"],
            description: "Accessible, validated multi-step registration form demonstrating best practices in form design and UX.",
            delay: 0.4
        }
    ];

    return (
        <section id="projects" className="section bg-transparent relative">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="container">
                <div className="text-center mb-16">
                    <h2 className="section-title">Featured <span className="text-primary">Projects</span></h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                    <p className="section-subtitle">
                        Highlighting some of the practical applications I've built.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {projects.map((project, index) => (
                        <div key={project.title} className={`${index === 0 || index === 3 ? 'md:col-span-2' : ''} h-full`}>
                            <ProjectCard {...project} />
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
