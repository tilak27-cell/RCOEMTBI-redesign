import React from 'react';
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { 
  Users, 
  Calendar, 
  Target as TargetIcon,
  Eye,
  Award,
  Zap,
  BookOpen,
  User,
  ArrowRight
} from "lucide-react";

const teamMembers = [
  { name: "Sujal Agrawal", role: "President", icon: User },
  { name: "Ibrahim Jukkarwala", role: "Secretary", icon: User },
  { name: "Sudhansh Chourasia", role: "Treasurer", icon: User },
  { name: "Kartik Upadhyay", role: "Head (Events)", icon: Calendar },
  { name: "Aditya Daharwal", role: "Head (Website)", icon: TargetIcon },
  { name: "Ruchi Shamdasani", role: "Head (Content)", icon: BookOpen },
  { name: "Vaidehi Ganvir", role: "Head (Media and Publicity)", icon: Eye },
  { name: "Aniket Singh", role: "Head (Marketing)", icon: Zap },
  { name: "Aniruddha Lakha", role: "Head (CSR)", icon: Award },
  { name: "Zaid Khan", role: "Head (Studentpreneurs Club)", icon: Users },
];

export function ECellPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            E-Cell Committee
          </motion.h1>
        </motion.div>

        {/* E-Cell Heading */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h1 
            className="text-5xl font-black tracking-tight mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span className="gradient-text">ECELL</span>
          </motion.h1>
        </motion.div>
        
        {/* Mission Section */}
        <motion.div 
          className="mb-16 bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="max-w-4xl mx-auto">
            <motion.div 
              className="flex items-center mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4"
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <TargetIcon className="h-6 w-6" />
              </motion.div>
              <motion.h2 
                className="text-2xl font-bold text-gray-900"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                Our Mission
              </motion.h2>
            </motion.div>
            <p className="text-lg text-gray-700 leading-relaxed">
              E-Cell strives to empower students by providing a platform for innovation and entrepreneurship. 
              Through mentorship, workshops, and collaborative events, we equip aspiring entrepreneurs with the tools, 
              resources, and networks needed to turn their ideas into successful ventures, fostering creativity and 
              real-world problem-solving skills among the student community.
            </p>
          </div>
        </motion.div>

        {/* Vision Section */}
        <div className="mb-16 bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-2xl">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-6">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600 mr-4">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our vision is to cultivate a vibrant entrepreneurial ecosystem within the college, where students are 
              encouraged to challenge norms, innovate, and launch impactful startups. We aim to create future leaders 
              who not only excel in business but also contribute meaningfully to society, driving positive change 
              through creativity and entrepreneurship.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-2xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Meet Our Team
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                  <Card className="text-center p-6 hover:shadow-lg transition-shadow h-full">
                    <motion.div 
                      className="w-24 h-24 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <member.icon className="h-12 w-12 text-blue-600" />
                    </motion.div>
                    <CardHeader>
                      <CardTitle className="text-xl">{member.name}</CardTitle>
                      <CardDescription>{member.role}</CardDescription>
                    </CardHeader>
                  </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Entrepreneurial Journey?</h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Join our community of innovators and turn your ideas into reality with the support of mentors and like-minded individuals.
            </p>
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
                  Join Our Team <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}