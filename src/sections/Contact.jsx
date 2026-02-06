import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, Code, Send } from 'lucide-react';

const ContactItem = ({ icon: Icon, label, value, href, color }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-primary/30 transition-all group"
    >
        <div className={`p-4 rounded-full ${color} text-white shadow-sm group-hover:scale-110 transition-transform`}>
            <Icon size={24} />
        </div>
        <div className="ml-5">
            <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">{label}</p>
            <p className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors break-all">{value}</p>
        </div>
    </a>
);

const Contact = () => {
    return (
        <section id="contact" className="section bg-purple-50 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

            <div className="container relative z-10">
                <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Get In <span className="text-primary">Touch</span></h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                    <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
                    <ContactItem
                        icon={Mail}
                        label="Email Me"
                        value="prasannakumar.singarapu@sasi.ac.in"
                        href="mailto:prasannakumar.singarapu@sasi.ac.in"
                        color="bg-red-500"
                    />
                    <ContactItem
                        icon={Phone}
                        label="Call Me"
                        value="+91 6309377457"
                        href="tel:+916309377457"
                        color="bg-blue-500"
                    />
                    <ContactItem
                        icon={Linkedin}
                        label="Connect"
                        value="Singarapu Prasanna"
                        href="https://linkedin.com"
                        color="bg-blue-700"
                    />
                    <ContactItem
                        icon={Github}
                        label="Collaborate"
                        value="Github Profile"
                        href="https://github.com"
                        color="bg-gray-800"
                    />
                    <ContactItem
                        icon={Code}
                        label="Challenge"
                        value="CodeChef Profile"
                        href="#"
                        color="bg-yellow-600"
                    />
                    <ContactItem
                        icon={Send}
                        label="Message"
                        value="Contact Form (Coming Soon)"
                        href="#"
                        color="bg-green-500"
                    />
                </div>

                <div className="text-center">
                    <a href="mailto:prasannakumar.singarapu@sasi.ac.in" className="inline-block bg-primary hover:bg-primary-dark text-white font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-glow transition-all transform hover:-translate-y-1">
                        Say Hello 👋
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
