import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const ExperienceItem = ({ role, company, duration, description, side }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`mb-12 flex justify-between items-center w-full ${side === 'left' ? 'md:flex-row-reverse' : ''} flex-col md:flex-row`}
    >
        {/* Spacer */}
        <div className="hidden md:block w-5/12"></div>

        {/* Center Line/Dot */}
        <div className="z-20 flex items-center justify-center my-4 md:my-0">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full shadow-lg border-4 border-white flex items-center justify-center text-white">
                <Briefcase size={16} />
            </div>
        </div>

        {/* Content Card */}
        <div className="w-full md:w-5/12 bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all relative group">
            {/* Arrow for Desktop */}
            <div className={`hidden md:block absolute top-[1.25rem] w-4 h-4 bg-white transform rotate-45 border-b border-r border-gray-100 ${side === 'left' ? '-right-2 border-l-0 border-t-0' : '-left-2 border-b-0 border-r-0 border-l border-t'}`}></div>

            <h3 className="font-bold text-gray-900 text-xl mb-1">{role}</h3>
            <h4 className="text-primary font-semibold text-lg mb-4">{company}</h4>

            <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4 border-b border-gray-100 pb-4">
                <span className="flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-full"><Calendar size={14} /> {duration}</span>
                {/* <span className="flex items-center gap-1"><MapPin size={14} /> Remote</span> */}
            </div>

            <ul className="space-y-2">
                {description.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600 text-base leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    </motion.div>
);

const Experience = () => {
    const experiences = [
        {
            role: "Frontend Development Intern",
            company: "CodeAlpha",
            duration: "Jul 2025 – Aug 2025",
            description: [
                "Architected an immersive Image Gallery and interactive query-based Music Player.",
                "Optimized frontend performance reducing load times by 20%.",
                "Authored comprehensive technical documentation for handover."
            ]
        },
        {
            role: "Web Developer Intern",
            company: "Cognifyz",
            duration: "May 2025 – Jun 2025",
            description: [
                "Transformed legacy layouts using Bootstrap and modern CSS Grid/Flexbox.",
                "Standardized media query breakpoints ensuring 100% device compatibility.",
                "Collaborated with the design team to implement pixel-perfect UIs."
            ]
        }
    ];

    return (
        <section id="experience" className="section bg-purple-50 relative">
            <div className="container">
                <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Internship <span className="text-secondary">Experience</span></h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full"></div>
                </motion.div>

                <div className="relative wrap overflow-hidden h-full">
                    {/* Vertical Line */}
                    <div className="absolute border-opacity-20 border-gray-400 h-full border-l-2 md:left-1/2 left-4 top-0 ml-[19px] md:ml-0"></div>

                    <div className="space-y-8 md:space-y-0">
                        {experiences.map((exp, index) => (
                            <ExperienceItem
                                key={exp.company}
                                {...exp}
                                side={index % 2 === 0 ? 'right' : 'left'}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
