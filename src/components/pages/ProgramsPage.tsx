import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Rocket, 
  Users, 
  BookOpen, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  ArrowRight,
  Lightbulb,
  Target,
  Award
} from "lucide-react";

const incubationPrograms = [
  {
    title: "Transpreneur Program",
    duration: "6 months",
    description: "Connects students with technology experts and entrepreneurs, fostering innovation and entrepreneurial spirit through interactive sessions and networking opportunities.",
    features: ["Expert Mentorship", "Networking Sessions", "Innovation Workshops", "Technology Transfer"],
    eligibility: "Students, Recent Graduates, Tech Enthusiasts",
    investment: "No Equity",
    color: "from-blue-400 to-blue-600"
  },
  {
    title: "Change Maker", 
    duration: "8 months",
    description: "Transformative cohort program for driving social change, focusing on collaborative problem-solving and empowering participants to create community impact.",
    features: ["Social Impact Focus", "Collaborative Learning", "Community Engagement", "Problem-Solving Skills"],
    eligibility: "Social Entrepreneurs, Change Agents",
    investment: "No Equity",
    color: "from-green-400 to-green-600"
  },
  {
    title: "Venture Vault",
    duration: "12 months", 
    description: "Comprehensive support for early-stage startups including mentorship, resource access, and networking with industry leaders for business growth.",
    features: ["Comprehensive Mentorship", "Resource Access", "Industry Networking", "Business Development"],
    eligibility: "Early-stage Startups, Validated Ideas",
    investment: "5-10% Equity",
    color: "from-purple-400 to-purple-600"
  }
];

const workshops = [
  {
    title: "Entrepreneurship Fundamentals",
    type: "Workshop Series",
    duration: "4 weeks",
    frequency: "Monthly",
    topics: ["Business Model Canvas", "Market Analysis", "Financial Planning", "Pitch Deck Creation"]
  },
  {
    title: "Technology & Innovation",
    type: "Technical Workshop",
    duration: "2 days",
    frequency: "Quarterly", 
    topics: ["Emerging Technologies", "Product Development", "IP Protection", "Technology Transfer"]
  },
  {
    title: "Funding & Investment",
    type: "Masterclass",
    duration: "1 day",
    frequency: "Bi-monthly",
    topics: ["Funding Stages", "Investor Relations", "Due Diligence", "Valuation Methods"]
  }
];

const mentorshipPrograms = [
  {
    title: "1-on-1 Mentoring",
    description: "Personalized guidance from industry experts",
    features: ["Weekly Sessions", "Industry Expertise", "Goal Setting", "Progress Tracking"],
    icon: Users,
    color: "from-orange-400 to-orange-600"
  },
  {
    title: "Group Mentoring",
    description: "Collaborative learning with peer startups",
    features: ["Peer Learning", "Group Discussions", "Shared Resources", "Network Building"],
    icon: BookOpen,
    color: "from-teal-400 to-teal-600"
  },
  {
    title: "Expert Sessions",
    description: "Specialized workshops by domain experts",
    features: ["Domain Expertise", "Latest Trends", "Best Practices", "Q&A Sessions"],
    icon: Award,
    color: "from-rose-400 to-rose-600"
  }
];

const fundingOptions = [
  {
    title: "Seed Funding",
    amount: "₹5L - ₹25L",
    description: "Initial funding for product development and early operations",
    criteria: ["Validated Idea", "Strong Team", "Market Potential", "Prototype Ready"],
    color: "from-emerald-400 to-emerald-600"
  },
  {
    title: "Growth Funding",
    amount: "₹25L - ₹1Cr",
    description: "Expansion funding for market penetration and scaling",
    criteria: ["Revenue Generation", "Proven Model", "Market Traction", "Growth Plan"],
    color: "from-blue-400 to-blue-600"
  },
  {
    title: "Bridge Funding",
    amount: "₹1Cr+",
    description: "Strategic funding for major milestones and market expansion",
    criteria: ["Established Business", "Strong Metrics", "Clear ROI", "Exit Strategy"],
    color: "from-violet-400 to-violet-600"
  }
];

export function ProgramsPage() {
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
              OUR <span className="gradient-text">PROGRAMS</span>
            </motion.h1>
            <motion.p 
              className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Comprehensive programs designed to support entrepreneurs at every stage of their journey, 
              from ideation to scaling successful businesses.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Button size="lg" className="gradient-blue text-white">
                Apply to Programs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Programs Tabs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="incubation" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-12">
              <TabsTrigger value="incubation" className="flex items-center space-x-2">
                <Rocket className="h-4 w-4" />
                <span>Incubation</span>
              </TabsTrigger>
              <TabsTrigger value="mentorship" className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>Mentorship</span>
              </TabsTrigger>
              <TabsTrigger value="workshops" className="flex items-center space-x-2">
                <BookOpen className="h-4 w-4" />
                <span>Workshops</span>
              </TabsTrigger>
              <TabsTrigger value="funding" className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4" />
                <span>Funding</span>
              </TabsTrigger>
            </TabsList>

            {/* Incubation Programs */}
            <TabsContent value="incubation">
              <motion.div 
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {incubationPrograms.map((program, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                    className="group"
                  >
                    <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500">
                      <CardHeader>
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${program.color} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <Rocket className="w-full h-full text-white" />
                        </div>
                        <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                          {program.title}
                        </CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{program.duration}</span>
                          </div>
                          <Badge variant="secondary">{program.investment}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <CardDescription className="text-base">
                          {program.description}
                        </CardDescription>
                        
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Key Features:</h4>
                          <ul className="space-y-2">
                            {program.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-center text-sm">
                                <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Eligibility:</h4>
                          <p className="text-sm text-muted-foreground">{program.eligibility}</p>
                        </div>

                        <Button className="w-full mt-4 group-hover:bg-primary group-hover:text-white transition-colors">
                          Apply Now
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>

            {/* Mentorship Programs */}
            <TabsContent value="mentorship">
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {mentorshipPrograms.map((program, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="group"
                  >
                    <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 text-center">
                      <CardContent className="p-8">
                        <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${program.color} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                          <program.icon className="w-full h-full text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                          {program.title}
                        </h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">{program.description}</p>
                        <ul className="space-y-2 text-left">
                          {program.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>

            {/* Workshops */}
            <TabsContent value="workshops">
              <motion.div 
                className="space-y-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {workshops.map((workshop, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-8">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-4 mb-4">
                              <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-xl flex items-center justify-center">
                                <BookOpen className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <h3 className="text-2xl font-bold text-foreground">{workshop.title}</h3>
                                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                  <Badge variant="outline">{workshop.type}</Badge>
                                  <span>{workshop.duration}</span>
                                  <span>• {workshop.frequency}</span>
                                </div>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                              {workshop.topics.map((topic, topicIndex) => (
                                <Badge key={topicIndex} variant="secondary" className="text-xs">
                                  {topic}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="mt-6 lg:mt-0 lg:ml-8">
                            <Button>Register Now</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>

            {/* Funding */}
            <TabsContent value="funding">
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {fundingOptions.map((funding, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                    className="group"
                  >
                    <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500">
                      <CardHeader>
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${funding.color} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <DollarSign className="w-full h-full text-white" />
                        </div>
                        <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                          {funding.title}
                        </CardTitle>
                        <div className="text-3xl font-black text-primary">
                          {funding.amount}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <CardDescription className="text-base">
                          {funding.description}
                        </CardDescription>
                        
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Criteria:</h4>
                          <ul className="space-y-2">
                            {funding.criteria.map((criterion, criterionIndex) => (
                              <li key={criterionIndex} className="flex items-center text-sm">
                                <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                                {criterion}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Button className="w-full mt-4 group-hover:bg-primary group-hover:text-white transition-colors">
                          Apply for Funding
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">Application Process</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Simple steps to join our programs and start your entrepreneurial journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Apply Online", description: "Submit your application with business plan", icon: Target },
              { step: "02", title: "Initial Review", description: "Our team reviews your application", icon: CheckCircle },
              { step: "03", title: "Pitch & Interview", description: "Present your idea to our panel", icon: Users },
              { step: "04", title: "Program Entry", description: "Welcome to RCOEM TBI family", icon: Rocket }
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <process.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm font-bold text-gray-800">
                    {process.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{process.title}</h3>
                <p className="text-muted-foreground">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}