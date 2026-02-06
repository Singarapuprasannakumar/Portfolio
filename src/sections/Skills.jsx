import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Layout, PenTool, Terminal, Settings } from 'lucide-react';

const SkillCard = ({ title, skills, icon: Icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="bg-white p-6 rounded-2xl shadow-md hover:shadow-2xl transition-all border border-gray-100 group relative overflow-hidden"
    >
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>

        <div className="relative z-10">
            <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-secondary transition-all shadow-sm group-hover:shadow-glow">
                <Icon className="text-gray-600 group-hover:text-white transition-colors" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">{title}</h3>
            <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <span
                        key={skill}
                        className="px-3 py-1.5 bg-gray-50 text-gray-700 rounded-lg text-sm font-medium border border-gray-200 group-hover:border-primary/20 group-hover:bg-white/80 transition-colors"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    </motion.div>
);

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            icon: Terminal,
            skills: ["Python", "JavaScript", "C", "Java", "SQL"],
            delay: 0.1
        },
        {
            title: "Frontend",
            icon: Layout,
            skills: ["React.js", "Tailwind CSS", "HTML5", "CSS3", "Framer Motion"],
            delay: 0.2
        },
        {
            title: "Backend",
            icon: Database,
            skills: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
            delay: 0.3
        },
        {
            title: "Tools",
            icon: Settings,
            skills: ["Git", "GitHub", "VS Code", "Postman", "Vite"],
            delay: 0.4
        },
        {
            title: "Gen AI & Other",
            icon: Code,
            skills: ["LLMs", "Prompt Engineering", "Canva", "Overleaf"],
            delay: 0.5
        }
    ];

    return (
        <section id="skills" className="section bg-purple-50 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(124,58,237,0.03)_2px,transparent_2px),linear-gradient(90deg,rgba(124,58,237,0.03)_2px,transparent_2px)] bg-[size:40px_40px]"></div>

            <div className="container relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Technical <span className="text-secondary">Skills</span></h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full"></div>
                    <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
                        A diverse skillset ranging from low-level programming to modern full-stack web development and AI integration.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category) => (
                        <SkillCard key={category.title} {...category} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
