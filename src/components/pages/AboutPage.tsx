import React from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Users, Target, ArrowRight } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export function AboutPage() {
  const stats = [
    { id: 1, name: 'Startups Incubated', value: '18+' },
    { id: 2, name: 'Success Rate', value: '85%' },
    { id: 3, name: 'Seed Funding', value: '₹30L+' },
    { id: 4, name: 'Startups Commercialized', value: '07' },
  ];

  const boardMembers = [
    "Dr. R. S. Pande (Chairman, RCOEM)",
    "Dr. R. L. Paikrao (Director, RCOEM)",
    "Dr. S. V. Kshirsagar (Registrar, RCOEM)",
    "Dr. S. K. Mahure (Dean R&D, RCOEM)",
    "Dr. S. M. Deshpande (HOD, CSE)",
    "Dr. A. P. Khedikar (Professor, Mechanical)",
    "Dr. V. M. Thakre (Professor, Civil)",
    "Dr. P. N. Chatur (Professor, E&TC)",
    "Dr. S. S. Limaye (Professor, IT)",
    "Mr. P. K. Agrawal (Industry Expert)",
    "Mr. A. N. Joshi (Industry Expert)"
  ];

  const teamMembers = [
    { name: "Dr. Rajesh P. Singh", role: "Chief Executive Officer" },
    { name: "Ms. Priya Sharma", role: "Incubation Manager" },
    { name: "Mr. Amit Patel", role: "Technology Consultant" },
    { name: "Ms. Neha Deshmukh", role: "Business Development Manager" },
    { name: "Mr. Rohan Verma", role: "Mentor - Startup Ecosystem" },
    { name: "Ms. Anjali Iyer", role: "Program Coordinator" }
  ];

  const socialMedia = [
    { name: 'Facebook', url: 'https://facebook.com/rcoemtbi' },
    { name: 'Twitter', url: 'https://twitter.com/rcoemtbi' },
    { name: 'LinkedIn', url: 'https://linkedin.com/company/rcoemtbi' },
    { name: 'Instagram', url: 'https://instagram.com/rcoemtbi' },
    { name: 'YouTube', url: 'https://youtube.com/rcoemtbi' }
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-20" id="about">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center rounded-full bg-primary/10 px-6 py-2 text-sm mb-6"
          >
            <Rocket className="h-4 w-4 text-primary mr-2" />
            <span className="text-primary font-medium">Nurturing Innovation Since 2010</span>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-6xl font-black tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="block text-foreground">ABOUT</span>
            <span className="gradient-text">RCOEM-TBI</span>
          </motion.h1>
          
          <motion.div 
            className="w-32 h-1 bg-gradient-to-r from-primary to-blue-600 mx-auto mb-12"
            initial={{ width: 0 }}
            animate={{ width: '8rem' }}
            transition={{ duration: 1, delay: 0.4 }}
          />
          
          {/* Main About Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              ABOUT <span className="text-primary">RCOEM-TBI</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              RCOEM Technology Business Incubator Foundation is a Section-8 company established under the aegis of 
              Shri Ramdeobaba College of Engineering and Management, Nagpur. TBI serves as a nurturing ground for 
              technology-based startups, providing them with the necessary infrastructure, mentorship, and resources 
              to transform innovative ideas into successful commercial ventures.
            </p>
            
            {/* Stats */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.id}
                  variants={item}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <p className="text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-gray-600 mt-2">{stat.name}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Mission Section */}
        <motion.div 
          className="bg-white rounded-2xl shadow-xl p-8 my-16 border border-gray-100"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-3xl font-bold mb-8 text-center gradient-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            OUR MISSION
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-700 mb-6">
                To create a vibrant innovation ecosystem that fosters entrepreneurship and supports the development 
                of technology-based solutions for societal and industrial challenges.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>To nurture and support technology-based startups</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>To facilitate technology commercialization</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>To promote industry-academia collaboration</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Key Objectives:</h4>
              <ul className="space-y-3">
                <li>• To provide state-of-the-art infrastructure for startups</li>
                <li>• To offer mentorship and business support services</li>
                <li>• To facilitate access to funding and investment</li>
                <li>• To organize training and capacity building programs</li>
                <li>• To foster innovation and research culture</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Board Members */}
        <motion.div 
          className="my-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-3xl font-bold mb-12 text-center gradient-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            COMPOSITION OF THE BOARD
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boardMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-primary"
              >
                <p className="text-gray-800">{member}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Members */}
        <motion.div 
          className="my-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-3xl font-bold mb-12 text-center gradient-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            OUR TEAM
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="p-6 text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-200 flex items-center justify-center text-2xl font-bold text-gray-500">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h4 className="text-xl font-semibold">{member.name}</h4>
                  <p className="text-primary">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div 
          className="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100 mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-3xl font-bold mb-8 gradient-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Contact Us
          </motion.h3>
          <div className="max-w-2xl mx-auto space-y-4">
            <p>
              <strong>Address:</strong> RCOEM TBI Foundation, Ramdeo Tekdi, Gittikhadan, Katol Road, 
              Nagpur - 440013, Maharashtra, India
            </p>
            <p><strong>Email:</strong> info@rcoemtbi.org</p>
            <p><strong>Phone:</strong> +91-712-2580011, +91-712-2580022</p>
            <p><strong>Website:</strong> www.rcoemtbi.org</p>
            
            <motion.div 
              className="flex justify-center space-x-6 mt-8"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {socialMedia.map((social, index) => (
                <motion.a
                  key={index}
                  variants={item}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-primary transition-colors flex items-center group"
                  aria-label={social.name}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="mr-2">{social.name}</span>
                  <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}
            </motion.div>
          </div>
          <motion.p 
            className="mt-12 text-lg font-medium italic text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Empowering innovators to build the future
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}