import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, User, Code } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="section bg-transparent relative">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">About <span className="text-primary">Me</span></h2>
                        <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                        {/* Professional Summary */}
                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-bl-full -mr-8 -mt-8 opacity-50 transition-transform group-hover:scale-110"></div>

                                <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-3 mb-4 relative z-10">
                                    <div className="p-2 bg-purple-100 rounded-lg text-primary">
                                        <User size={24} />
                                    </div>
                                    Professional Summary
                                </h3>
                                <p className="text-gray-600 leading-relaxed text-lg relative z-10">
                                    I am an <span className="font-semibold text-primary">AI Engineer</span> and <span className="font-semibold text-primary">MERN Full-Stack Developer</span> capable of designing and deploying intelligent, scalable web applications. I combine robust backend architectures with sleek, responsive frontends.
                                </p>
                                <p className="text-gray-600 leading-relaxed text-lg mt-4 relative z-10">
                                    My passion lies in <strong>problem-solving</strong>. With a 2-star rating on CodeChef and over 3000+ problems solved, I enjoy tackling algorithmic challenges. I was also a Finalist in the **Smart India Hackathon 2025**.
                                </p>
                            </div>
                        </div>

                        {/* Education */}
                        <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl border border-purple-100 shadow-lg hover:shadow-xl transition-all relative overflow-hidden">
                            {/* Decor elements */}
                            <div className="absolute bottom-0 right-0 w-40 h-40 bg-pink-100 rounded-tl-full opacity-30"></div>

                            <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-3 mb-8">
                                <div className="p-2 bg-pink-100 rounded-lg text-secondary">
                                    <BookOpen size={24} />
                                </div>
                                Education
                            </h3>

                            <div className="relative border-l-4 border-primary/30 pl-8 py-2 space-y-4">
                                <div className="absolute -left-[11px] top-2 w-5 h-5 bg-primary rounded-full border-4 border-white shadow-sm"></div>
                                <div>
                                    <h4 className="text-xl font-bold text-gray-900">B.Tech Computer Science Engineering</h4>
                                    <p className="text-primary font-semibold text-lg">Sasi Institute of Technology and Engineering</p>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-500 font-medium">
                                    <span className="bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100">2023 – Present</span>
                                    <span className="text-secondary">Expected Graduation: 2027</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
