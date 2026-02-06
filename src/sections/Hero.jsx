import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, FileText } from 'lucide-react';
import profileImg from '../assets/profile-new.png';

const Hero = () => {
    return (
        <section id="home" className="section min-h-screen flex items-center pt-16 relative overflow-hidden bg-purple-50">
            {/* Background Blobs */}
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-purple-200/50 rounded-full blur-3xl opacity-50 -z-10"></div>

            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="container w-full z-10">
                <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[500px] h-[500px] bg-pink-100/50 rounded-full blur-3xl opacity-50 -z-10"></div>

                <div className="container w-full z-10">
                    <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">

                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex-1 text-center md:text-left"
                        >
                            <div className="inline-block px-4 py-1 mb-4 rounded-full bg-purple-100 text-primary font-medium text-sm">
                                👋 Welcome to my portfolio
                            </div>
                            <h2 className="text-xl md:text-2xl text-gray-800 font-medium mb-2">Hello, I'm</h2>
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-6 leading-tight tracking-tight">
                                SINGARAPU <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-vibrant to-secondary">PRASANNA KUMAR</span>
                            </h1>
                            <h3 className="text-2xl md:text-3xl text-gray-700 mb-6 font-semibold">
                                AI Engineer | MERN Full-Stack Developer
                            </h3>
                            <p className="text-gray-600 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed text-lg font-light">
                                I build intelligent web applications and solve complex problems.
                                Passionate about merging <span className="text-primary font-bold">AI</span> with <span className="text-primary font-bold">Full-Stack Development</span> to create impactful solutions.
                            </p>

                            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                                <a
                                    href="#projects"
                                    className="bg-gradient-to-r from-primary to-secondary hover:from-primary-dark hover:to-primary text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg hover:shadow-glow transform hover:-translate-y-1 flex items-center gap-2"
                                >
                                    View Projects <ArrowRight size={20} />
                                </a>
                                <a
                                    href="#contact"
                                    className="bg-white text-gray-800 border border-gray-200 hover:border-primary hover:text-primary px-8 py-3.5 rounded-full font-bold transition-all shadow-sm hover:shadow-md flex items-center gap-2"
                                >
                                    Contact Me
                                </a>
                            </div>

                            <div className="flex gap-6 mt-10 justify-center md:justify-start">
                                {[
                                    { icon: Github, href: "https://github.com" },
                                    { icon: Linkedin, href: "https://linkedin.com" },
                                    { icon: Mail, href: "mailto:prasannakumar.singarapu@sasi.ac.in" },
                                    { icon: FileText, href: "#" } // Resume
                                ].map((item, index) => (
                                    <a
                                        key={index}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-white rounded-full text-gray-600 hover:text-primary hover:shadow-md transition-all border border-gray-100"
                                    >
                                        <item.icon size={22} />
                                    </a>
                                ))}
                            </div>
                        </motion.div>

                        {/* Image Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex-1 flex justify-center relative"
                        >
                            <div className="relative w-72 h-72 md:w-[450px] md:h-[450px]">
                                {/* Spinning rings */}
                                <div className="absolute inset-0 rounded-full border border-dashed border-primary/30 animate-[spin_10s_linear_infinite]"></div>
                                <div className="absolute inset-4 rounded-full border border-dashed border-secondary/30 animate-[spin_15s_linear_infinite_reverse]"></div>

                                <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary to-secondary p-1 shadow-2xl">
                                    <img
                                        src={profileImg}
                                        alt="Singarapu Prasanna Kumar"
                                        className="rounded-full w-full h-full object-cover border-4 border-white"
                                    />
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
