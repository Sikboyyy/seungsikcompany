"use client";

import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
      <header className="fixed top-0 left-0 w-full bg-black bg-opacity-50 backdrop-blur-md z-10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-gray-500">
            ABCD Company
          </h1>
          <nav className="hidden md:flex space-x-8">
            <a href="#services" className="hover:text-gray-400">Services</a>
            <a href="#about" className="hover:text-gray-400">About</a>
            <a href="#contact" className="hover:text-gray-400">Contact</a>
          </nav>
        </div>
      </header>

      <main className="pt-24">
        <section
          id="hero"
          className="min-h-screen flex items-center justify-center text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-6"
          >
            <h2 className="text-5xl md:text-7xl font-extrabold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-600">
                Innovate. Create. Elevate.
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              ABCD Company is a leading provider of innovative solutions that
              help businesses achieve their goals.
            </p>
            <a
              href="#services"
              className="inline-flex items-center px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors"
            >
              Explore Our Services <FaArrowRight className="ml-2" />
            </a>
          </motion.div>
        </section>

        <section id="services" className="py-20">
          <div className="container mx-auto px-6">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-12"
            >
              Our Services
            </motion.h3>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-900 p-8 rounded-lg"
              >
                <h4 className="text-2xl font-bold mb-4">Web Development</h4>
                <p className="text-gray-400">
                  We build modern, responsive, and high-performing websites.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-gray-900 p-8 rounded-lg"
              >
                <h4 className="text-2xl font-bold mb-4">Mobile App Development</h4>
                <p className="text-gray-400">
                  We create native and cross-platform mobile applications.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                viewport={{ once: true }}
                className="bg-gray-900 p-8 rounded-lg"
              >
                <h4 className="text-2xl font-bold mb-4">UI/UX Design</h4>
                <p className="text-gray-400">
                  We design intuitive and engaging user interfaces.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="about" className="py-20 bg-gray-900">
          <div className="container mx-auto px-6">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-12"
            >
              About Us
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-gray-400 max-w-3xl mx-auto text-center"
            >
              Founded in 2024, ABCD Company has been at the forefront of
              digital innovation. Our team of experts is dedicated to
              delivering cutting-edge solutions that drive success for our
              clients.
            </motion.p>
          </div>
        </section>

        <section id="contact" className="py-20">
          <div className="container mx-auto px-6 text-center">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-4xl font-bold mb-4"
            >
              Contact Us
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-gray-400 mb-8"
            >
              Have a project in mind? We'd love to hear from you.
            </motion.p>
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              href="mailto:contact@abcd.com"
              className="inline-flex items-center px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors"
            >
              Get in Touch
            </motion.a>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 py-8">
        <div className="container mx-auto px-6 text-center text-gray-500">
          <p>&copy; 2024 ABCD Company. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}