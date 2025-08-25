import React from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { 
  Search,
  Linkedin,
  Mail,
  MapPin,
  Award,
  Users,
  BookOpen,
  Star,
  Filter,
  ExternalLink
} from "lucide-react";

const mentors = [
  {
    name: "PRABODH HALDE",
    position: "Head Regulatory Affairs",
    organization: "Marico",
    image: "",
    bio: "Dr. Prabodh Halde an esteemed professional, leads Marico's regulatory affairs division, leveraging over 30 years of expertise in food processing technology to spearhead innovation and excellence in the field.",
    expertise: ["Food Processing", "Regulatory Affairs", "Innovation Management"],
    mentorshipArea: "Technology",
    experience: "30+ Years Experience",
    email: "",
    linkedin: "",
    category: "Technology"
  },
  {
    name: "GOUTAM DUTTA",
    position: "Senior Advisory Solution Architect",
    organization: "IBM",
    image: "",
    bio: "Mr. Goutam Dutta, an esteemed Senior Advisory Solution Architect at IBM, leverages an impressive 24 years of industry experience to provide cutting-edge solutions, embodying a legacy of excellence in technology innovation and strategic advisory.",
    expertise: ["Solution Architecture", "Technology Innovation", "Strategic Advisory"],
    mentorshipArea: "Product Development",
    experience: "24 Years Experience",
    email: "",
    linkedin: "",
    category: "Product"
  },
  {
    name: "DEEPAK JHA",
    position: "Product Manager",
    organization: "Lightbeam AI",
    bio: "A seasoned Product Manager at LightBeam AI, boasting a decade of diverse experience in AI, Security, Privacy, Marketing, Healthcare, Social Media, and Fashion industries.",
    expertise: ["AI", "Product Management", "Marketing", "Healthcare", "Social Media"],
    mentorshipArea: "Early Stage Ideation",
    experience: "10 Years Experience",
    email: "",
    linkedin: "",
    category: "Ideation"
  },
  {
    name: "SARIKA NARAYAN",
    position: "Independent Business Consultant",
    organization: "Self-Employed",
    bio: "Ms. Sarika Narayan leverages over two decades of experience in driving business planning and strategy, net margin realization, and product development and marketing. Specializing in empowering low-income artisan enterprises, she pioneers sustainable growth and market expansion strategies.",
    expertise: ["Business Strategy", "Product Development", "Marketing", "Sustainable Growth"],
    mentorshipArea: "Business Strategy",
    experience: "20+ Years Experience",
    email: "",
    linkedin: "",
    category: "Strategy"
  },
  {
    name: "PRATIK BAHETI",
    position: "Senior Engineer",
    organization: "Capegemini",
    bio: "Mr. Pratik Baheti is a seasoned Senior Engineer at Capgemini with a specialization in Electronics, boasting 9 years of invaluable expertise in product development.",
    expertise: ["Electronics", "Product Development", "Engineering"],
    mentorshipArea: "Early Stage Ideation",
    experience: "9 Years Experience",
    email: "",
    linkedin: "",
    category: "Ideation"
  },
  {
    name: "RITWIK NIKAM",
    position: "Strategy Execution Manager",
    organization: "Merck Life Sciences",
    bio: "Mr. Ritwik Nikam, boasting 14 years of rich experience, shines as a Strategy Execution Manager at Merck Life Sciences, demonstrating proficiency in turning strategic visions into successful realities.",
    expertise: ["Strategy Execution", "Business Transformation", "Life Sciences"],
    mentorshipArea: "Business Strategy",
    experience: "14 Years Experience",
    email: "",
    linkedin: "",
    category: "Strategy"
  },
  {
    name: "AMIT RAHALKAR",
    position: "Senior Technology Program Manager",
    organization: "Amazon",
    bio: "Mr. Amit Rahalkar, a distinguished Senior Technology Program Manager at Amazon, brings a wealth of experience spanning 23 years, guiding strategic initiatives with precision and expertise in the ever-evolving landscape of technology and e-commerce.",
    expertise: ["Technology Management", "Program Management", "E-commerce", "Strategic Planning"],
    mentorshipArea: "Technology",
    experience: "23 Years Experience",
    email: "",
    linkedin: "",
    category: "Technology"
  },
  {
    name: "AKASH NAOGHARE",
    position: "Founder",
    organization: "Beejotsav, Akdee Clothing",
    bio: "Mr. Akash Naoghare, Founder of Beejotsav / Akdee Clothing, with a decade-long background in spearheading ventures at the intersection of Agriculture, Food Systems, Sustainability, and Fashion.",
    expertise: ["Agriculture", "Sustainability", "Fashion", "Entrepreneurship"],
    mentorshipArea: "Early Stage Ideation",
    experience: "10 Years Experience",
    email: "",
    linkedin: "",
    category: "Ideation"
  },
  {
    name: "AGHA AHMAD",
    position: "Founder & President",
    organization: "Afifa Foundation",
    bio: "Mr. Agha Ahmad, a seasoned social entrepreneur with over a decade of experience, is the visionary founder and president of Afifa Foundation, dedicated to guiding impactful initiatives for positive societal change.",
    expertise: ["Social Entrepreneurship", "Non-profit Management", "Social Impact"],
    mentorshipArea: "Early Stage Ideation",
    experience: "10+ Years Experience",
    email: "",
    linkedin: "",
    category: "Ideation"
  },
  {
    name: "PANKAJ KATIYAR",
    position: "Senior Manager Hardware System Engg",
    organization: "Micron Technology",
    bio: "Mr. Pankaj Katiyar, a seasoned Senior Manager in Hardware System Engineering at Micron Technology, brings invaluable expertise to the table, embodying excellence in technological innovation and leadership.",
    expertise: ["Hardware Engineering", "System Design", "Technology Leadership"],
    mentorshipArea: "Product Development",
    experience: "15+ Years Experience",
    email: "",
    linkedin: "",
    category: "Product"
  },
  {
    name: "SHABBIR SHEIKH",
    position: "Program Manager (e-Mobility)",
    organization: "Schaeffler India Limited",
    bio: "Mr. Shabbir Sheikh, Program Manager of Future Mobility at Schaeffler India Limited, channels 16 years of expertise in fuel cell and thermal management technologies. His commitment to advancing automotive innovation fuels Schaeffler's leadership in future mobility solutions.",
    expertise: ["e-Mobility", "Fuel Cell Technology", "Thermal Management", "Automotive Innovation"],
    mentorshipArea: "Technology",
    experience: "16 Years Experience",
    email: "",
    linkedin: "",
    category: "Technology"
  },
  {
    name: "KARTIK IYER",
    position: "Head of Operations",
    organization: "Practo Technologies",
    bio: "Mr. Kartik Iyer, serving as the Head of Operations and Experience at Practo Technologies, brings two decades of extensive experience to the forefront, driving operational excellence and enhancing user experiences with remarkable proficiency.",
    expertise: ["Operations Management", "User Experience", "Healthcare Technology"],
    mentorshipArea: "Operations",
    experience: "20 Years Experience",
    email: "",
    linkedin: "",
    category: "Operations"
  },
  {
    name: "ANSHUL RATHI",
    position: "Founder & CEO",
    organization: "CertifyOS",
    bio: "Mr. Anshul Rathi, the CEO of CertifyOS, leads with vision and innovation, driving the company forward with 8 years of dynamic leadership and a commitment to excellence in the cybersecurity industry.",
    expertise: ["Cybersecurity", "Entrepreneurship", "Startup Leadership"],
    mentorshipArea: "Early Stage Ideation",
    experience: "8 Years Experience",
    email: "",
    linkedin: "",
    category: "Ideation"
  },
  {
    name: "NISHCHAL DIWATE",
    position: "Software Manager",
    organization: "Bosch (Germany)",
    bio: "Mr. Nishchal, an accomplished Software Manager at Bosch in Germany, brings 13 years of expertise to the table, driving software development initiatives with precision and innovation in the automotive industry's technological forefront.",
    expertise: ["Software Development", "Automotive Technology", "Team Leadership"],
    mentorshipArea: "Technology",
    experience: "13 Years Experience",
    email: "",
    linkedin: "",
    category: "Technology"
  },
  {
    name: "ROHIT HIMTE",
    position: "Managing Director",
    organization: "Nodhrita Events Private Limited",
    bio: "Mr. Rohit Himte, the Managing Director of Nodhrita Events Pvt. Ltd., leverages eight years of expertise in both branding and digital marketing, driving the company's brand visibility and digital presence to new heights in the competitive events industry.",
    expertise: ["Branding", "Digital Marketing", "Event Management"],
    mentorshipArea: "Business Strategy",
    experience: "8 Years Experience",
    email: "",
    linkedin: "",
    category: "Strategy"
  },
  {
    name: "MAHAVIR SHARMA",
    position: "Chairman",
    organization: "Rajasthan Angels",
    bio: "Mr. Mahavir Pratap Sharma, Chairman of Rajasthan Angels (RAIN), brings 13 years of expertise in guiding early-stage ideation across various domains. With an agnostic approach, he fosters innovation and growth in startup ecosystems.",
    expertise: ["Startup Investment", "Early-stage Funding", "Ecosystem Development"],
    mentorshipArea: "Early Stage Ideation",
    experience: "13 Years Experience",
    email: "",
    linkedin: "",
    category: "Ideation"
  },
  {
    name: "RITESH TOSHNIWAL",
    position: "Managing Partner",
    organization: "ThinKuvate Ventures Private Limited",
    bio: "Mr. Ritesh Toshniwal serves as the Managing Partner at ThinKuvate Ventures Pvt. Ltd. With a focus on startup investments, technology marketing, and enterprise go-to-market strategies, he brings 25 years of expertise to the table.",
    expertise: ["Venture Capital", "Technology Marketing", "GTM Strategy"],
    mentorshipArea: "Early Stage Ideation",
    experience: "25 Years Experience",
    email: "",
    linkedin: "",
    category: "Ideation"
  },
  {
    name: "ANAND TAJPURIYA",
    position: "Director",
    organization: "ART Capital",
    bio: "Mr. Anand Tajpuriya, Director at ART Capital, specializing in startups, growth, sales, and business development with over 15 years of expertise. Proficient in marketing and branding strategies for fostering business success.",
    expertise: ["Startup Growth", "Sales Strategy", "Business Development", "Marketing & Branding"],
    mentorshipArea: "Marketing & Branding",
    experience: "15+ Years Experience",
    email: "",
    linkedin: "",
    category: "Marketing"
  },
  {
    name: "PANKAJ HOLEY",
    position: "Manager, Central Manufacturing Engg",
    organization: "Mahindra & Mahindra Limited",
    bio: "Mr. Pankaj Holey, Manager at Mahindra and Mahindra Ltd, proficient in manufacturing and process excellence with 17 years of experience in operations management. Skilled in project management, driving initiatives for streamlined processes and enhanced productivity.",
    expertise: ["Manufacturing", "Process Excellence", "Operations Management", "Project Management"],
    mentorshipArea: "Operations",
    experience: "17 Years Experience",
    email: "",
    linkedin: "",
    category: "Operations"
  },
  {
    name: "RUPALI MUDALIAR",
    position: "FinTech Consultant",
    organization: "IFSCA",
    bio: "Mr. Rupali Mudaliar, a Consultant at the International Financial Services Centres Authority (IFSCA) established by the Government of India, boasts over 11 years of extensive experience in FinTech, Legal, Company Secretarial, and Compliance domains.",
    expertise: ["FinTech", "Legal Compliance", "Regulatory Affairs", "Financial Services"],
    mentorshipArea: "Legal",
    experience: "11+ Years Experience",
    email: "",
    linkedin: "",
    category: "Legal"
  }
];

const categories = [
  { name: "All", count: mentors.length, icon: Users },
  { name: "Technology", count: mentors.filter(m => m.category === "Technology").length, icon: BookOpen },
  { name: "Business", count: mentors.filter(m => m.category === "Business").length, icon: Award },
  { name: "Finance", count: mentors.filter(m => m.category === "Finance").length, icon: Star },
  { name: "Ideation", count: mentors.filter(m => m.category === "Ideation").length, icon: BookOpen },
  { name: "Strategy", count: mentors.filter(m => m.category === "Strategy").length, icon: BookOpen },
  { name: "Operations", count: mentors.filter(m => m.category === "Operations").length, icon: BookOpen },
  { name: "Legal", count: mentors.filter(m => m.category === "Legal").length, icon: BookOpen },
  { name: "Product", count: mentors.filter(m => m.category === "Product").length, icon: BookOpen },
  { name: "Marketing", count: mentors.filter(m => m.category === "Marketing").length, icon: Users }
];

const mentorshipAreas = [
  "Early Stage Ideation", "Product Development", "Technology", "Business Strategy", 
  "Funding & Capital Management", "Legal", "Import Export", "Any"
];

export function MentorsPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-black mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              OUR <span className="gradient-text">MENTORS</span>
            </motion.h1>
            <motion.p 
              className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Connect with industry experts and successful entrepreneurs who guide startups 
              through their journey from ideation to success.
            </motion.p>
            
            {/* Search and Filter */}
            <motion.div 
              className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search mentors by name, expertise, or organization..." 
                  className="pl-10 bg-white border-2 focus:border-primary"
                />
              </div>
              <Button variant="outline" className="flex items-center space-x-2">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "100+", label: "Expert Mentors", icon: Users },
              { value: "25+", label: "Industries Covered", icon: Award },
              { value: "500+", label: "Startups Mentored", icon: BookOpen },
              { value: "15+", label: "Years Experience", icon: Star }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl font-black text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Mentor Categories</h2>
            <p className="text-lg text-muted-foreground">Find mentors by their area of expertise</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={index}
                className="p-4 bg-white rounded-xl border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all duration-300 text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <category.icon className="h-8 w-8 mx-auto mb-2 text-muted-foreground group-hover:text-primary transition-colors" />
                <div className="font-semibold text-foreground group-hover:text-primary transition-colors">{category.name}</div>
                <div className="text-sm text-muted-foreground">({category.count})</div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Mentors Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mentors.map((mentor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <div className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6 text-center pb-4">
                    <div className="relative mb-6">
                      <div className="w-24 h-24 mx-auto rounded-full overflow-hidden ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300">
                        <img 
                          src={mentor.image} 
                          alt={mentor.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="absolute -bottom-2 -right-2">
                        <span className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden border-transparent [a&]:hover:bg-primary/90 bg-gradient-to-r from-primary to-secondary text-white">
                          {mentor.category}
                        </span>
                      </div>
                    </div>
                    
                    <h4 className="text-xl group-hover:text-primary transition-colors duration-300 mb-1">
                      {mentor.name}
                    </h4>
                    <p className="text-primary font-medium mb-1">{mentor.position}</p>
                    <p className="text-sm text-muted-foreground mb-3">{mentor.organization}</p>
                    
                    <div className="flex justify-center space-x-2 mb-4">
                      <span className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground text-xs">
                        {mentor.mentorshipArea}
                      </span>
                      <span className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90 text-xs">
                        {mentor.experience}
                      </span>
                    </div>
                  </div>
                  
                  <div className="px-6 [&:last-child]:pb-6 space-y-4">
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                      {mentor.bio}
                    </p>
                    
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 text-sm">Areas of Expertise:</h4>
                      <div className="flex flex-wrap gap-1">
                        {mentor.expertise.slice(0, 3).map((skill, skillIndex) => (
                          <span key={skillIndex} className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90 text-xs">
                            {skill}
                          </span>
                        ))}
                        {mentor.expertise.length > 3 && (
                          <span className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90 text-xs">
                            +{mentor.expertise.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex space-x-2">
                        <button className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-8 rounded-md gap-1.5 has-[>svg]:px-2.5 p-2">
                          <Linkedin className="h-4 w-4" />
                        </button>
                        <button className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-8 rounded-md gap-1.5 has-[>svg]:px-2.5 p-2">
                          <Mail className="h-4 w-4" />
                        </button>
                      </div>
                      <button className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-primary hover:bg-primary/90 h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5 gradient-blue text-white group-hover:shadow-lg transition-all">
                        Connect
                        <ExternalLink className="ml-1 h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentorship Areas */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">Mentorship Areas</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our mentors cover diverse areas of expertise to support every aspect of your startup journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mentorshipAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="p-4 bg-white rounded-lg border border-gray-200 hover:border-primary hover:shadow-lg transition-all duration-300 text-center cursor-pointer group"
              >
                <div className="text-foreground group-hover:text-primary transition-colors font-medium">
                  {area}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Connect with Mentors?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Join our mentorship program and get guidance from industry experts who have 
              successfully built and scaled businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
                Join Mentorship Program
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                Schedule a Session
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}