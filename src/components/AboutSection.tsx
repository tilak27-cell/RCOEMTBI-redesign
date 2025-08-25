import React from 'react';
import { Card, CardContent } from "./ui/card";
import { motion } from "framer-motion";

const stats = [
  { id: 1, name: 'Startups Incubated', value: '18+' },
  { id: 2, name: 'Success Rate', value: '85%' },
  { id: 3, name: 'Seed Funding', value: '₹30L+' },
  { id: 4, name: 'Startups Commercialized', value: '07' },
];

const boardMembers = [
  'Satyanarayan Nandlal Nuwal - Director (Industrialist)',
  'Shyamsunder Fatehlalji Rathi – Director & CEO (Business Professional)',
  'Chandrakant Jaydevshankar Thakar - Director (Business Professional)',
  'Rajendra Banwarilal Purohit - Director (Business Professional)',
  'Kailashchandra Bisesarlal Agrawal - Director (Business Professional)',
  'Ashokkumar Banwarilal Pacheriwala - Director (Business Professional)',
  'Pradeep Babulal Agrawal - Director (Business Professional)',
  'Rajendra Mukundarao Patrikar - Director (Academician)',
  'Shashikant Eknath Chaudhary - Director (Business Professional & Investor)',
  'Rajesh Suresh Pande - Director (Academician)',
  'Rupesh Shyam Pais - Director (Academician)'
];

const teamMembers = [
  {
    name: 'Dr. Rupesh Pais',
    role: 'Director and Dean (Entrepreneurship, Innovation Startup & Incubation)'
  },
  {
    name: 'Dr. Richa Khandelwal',
    role: 'Associate Dean (Entrepreneurship, Innovation Startup & Incubation)'
  },
  {
    name: 'Prashant Umbarkar',
    role: 'Manager, RCOEM TBI Foundation'
  }
];

export function AboutSection() {
  return (
    <div className="py-16 bg-gray-50" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main About Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            ABOUT <span className="text-primary">RCOEM-TBI</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          
          <div className="text-left space-y-6 text-muted-foreground">
            <p>
              RCOEM TBI Foundation, a section 8 company registered under section 7 of the Companies Act, 2013 established at RCOEM to give momentum to innovation, entrepreneurship and incubation support related activities. It is a flagship initiative of the institute, intended to build a strong eco-system for nurturing innovation and startups in the region that will drive sustainable economic growth and generate employment opportunities.
            </p>
            <p>
              To impart impetus to innovation eco system, the Institute has established "RCOEM Technology Business Incubators Foundation", a section 8 company in Dec 2016. The institute has established "Center for Invention, Innovation, Incubation & Training (CIIIT)" in 2019 ; estimated cost Rs. 23.50 Cr with Tata Technologies for promoting technology based startups. The center provides tools, technology and services support for Design and Engineering, Virtual Verification and Analysis and Product Lifecycle Management.
            </p>
            <p>
              To foster eco system for innovation, the RCOEM TBI emphasizes on inculcating students for entrepreneurial process, year around conduction of Entrepreneurship Development Programs, Design Thinking, Ideation Workshops, Pitch Your Idea, Business Plan Competitions, Transpreneur, ChangeMakers etc. More than 50 programs have been organized in last two years.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 my-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm font-medium text-muted-foreground">{stat.name}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-xl shadow-md p-8 my-16">
          <h3 className="text-2xl font-bold mb-6 text-center">OUR MISSION</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Eco-System: Nurturing innovation and Startups in the region that will drive sustainable economic growth and employment.",
              "Venture Creation: To inculcate entrepreneurship and new venture creation based on innovative technology.",
              "Technology Commercialization: To provide a platform for speedy Commercialization of technologies developed in the host institution.",
              "Interfacing: To provide interfacing between academia, industry and financial institution.",
              "Networking: To provide networking between academia, industry and financial institution.",
              "Value Addition: To provide value added services viz. legal, financial, technical, IPR, etc."
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
                <p className="text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Board Members */}
        <div className="my-16">
          <h3 className="text-2xl font-bold mb-8 text-center">COMPOSITION OF THE BOARD</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boardMembers.map((member, index) => (
              <div key={index} className="flex items-start space-x-3">
                <span className="font-medium text-primary">{index + 1}.</span>
                <p className="text-muted-foreground">{member}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Members */}
        <div className="my-16">
          <h3 className="text-2xl font-bold mb-8 text-center">OUR TEAM</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-md p-6 text-center"
              >
                <h4 className="text-xl font-semibold mb-2">{member.name}</h4>
                <p className="text-muted-foreground text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-primary/5 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-6">Contact Us</h3>
          <p className="text-muted-foreground mb-4">
            RCOEM-TATA-CIIIT, Katol Rd, near Ramdeobaba Temple, Gittikhadan, Nagpur, Maharashtra 440013
          </p>
          <p className="text-muted-foreground mb-4">
            <a href="tel:09168067277" className="hover:text-primary transition-colors">
              +91 9168067277
            </a>
            <br />
            <a href="mailto:rcoemtbi@rknec.edu" className="hover:text-primary transition-colors">
              rcoemtbi@rknec.edu
            </a>
          </p>
          <div className="flex justify-center space-x-4 mt-6">
            {['Twitter', 'Youtube', 'Instagram'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label={social}
              >
                {social}
              </a>
            ))}
          </div>
          <p className="mt-8 text-lg font-medium italic text-muted-foreground">
            Dream big, deliver bigger.
          </p>
        </div>
      </div>
    </div>
  );
}