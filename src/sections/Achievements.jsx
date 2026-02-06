import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Users, Star } from 'lucide-react';

const AchievementItem = ({ title, icon: Icon, items, color }) => (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-transform hover:-translate-y-1 group">
        <div className={`flex items-center gap-4 mb-6`}>
            <div className={`p-3 rounded-xl ${color} text-white shadow-md group-hover:scale-110 transition-transform`}>
                <Icon size={28} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
        </div>
        <ul className="space-y-4">
            {items.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-600 font-medium">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    </div>
);

const Achievements = () => {
    return (
        <section id="certifications" className="section bg-transparent">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Achievements</h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                    <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
                        A reflection of my dedication, rapid learning, and leadership.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AchievementItem
                        title="Certifications"
                        icon={Award}
                        color="bg-blue-500"
                        items={[
                            "Smart India Hackathon 2025 (Finalist)",
                            "Data Structures using Python – Infosys",
                            "SQL & Relational Databases – IBM",
                            "HTML & CSS – CodeChef",
                            "OOP in Python – CodeChef"
                        ]}
                    />

                    <AchievementItem
                        title="Competitive Coding"
                        icon={Trophy}
                        color="bg-yellow-500"
                        items={[
                            "Solved 3333+ problems on CodeChef",
                            "Solved 65+ problems on LeetCode",
                            "Achieved strong rank in Hackerrank"
                        ]}
                    />

                    <AchievementItem
                        title="Leadership"
                        icon={Users}
                        color="bg-green-500"
                        items={[
                            "Organized ACM Hackathon (100+ Attendees)",
                            "Mentored 60+ students in career guidance programs",
                            "Core Team Member of College Tech Club"
                        ]}
                    />
                </div>
            </div>
        </section>
    );
};

export default Achievements;
