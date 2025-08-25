import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  ExternalLink, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign, 
  TrendingUp,
  Award,
  Rocket,
  Target,
  Building
} from "lucide-react";

const startups = [
  {
    name: "4MechHelp",
    logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
    description: "Innovative mechanical engineering solutions and services platform.",
    category: "Engineering",
    stage: "Growth",
    founded: "2020",
    location: "Nagpur, India",
    funding: "₹1.2 Cr",
    employees: "15+",
    website: "https://4mechhelp.com",
    story: "Bridging the gap between mechanical engineering expertise and industry needs.",
    impact: "Served 200+ engineering projects across Maharashtra",
    status: "active"
  },
  {
    name: "HappiCo",
    logo: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=100&h=100&fit=crop",
    description: "Employee wellness and happiness platform for modern workplaces.",
    category: "HR Tech",
    stage: "Scaling",
    founded: "2021",
    location: "Pune, India",
    funding: "₹80 L",
    employees: "12",
    website: "https://happico.in",
    story: "Transforming workplace culture through data-driven wellness programs.",
    impact: "Improved employee satisfaction by 45% across 50+ companies",
    status: "active"
  },
  {
    name: "FosterReads",
    logo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=100&h=100&fit=crop",
    description: "Digital library platform promoting reading culture among youth.",
    category: "EdTech",
    stage: "Growth",
    founded: "2019",
    location: "Mumbai, India",
    funding: "₹1.5 Cr",
    employees: "18",
    website: "https://fosterreads.com",
    story: "Democratizing access to quality literature and educational content.",
    impact: "Served 25,000+ readers across 15 states",
    status: "active"
  },
  {
    name: "Agrodia",
    logo: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=100&h=100&fit=crop",
    description: "Smart agriculture solutions using IoT and data analytics.",
    category: "AgriTech",
    stage: "Seed",
    founded: "2022",
    location: "Nagpur, India",
    funding: "₹65 L",
    employees: "10",
    website: "https://agrodia.in",
    story: "Empowering farmers with technology-driven agricultural insights.",
    impact: "Increased crop yield by 25% for 500+ farmers",
    status: "active"
  },
  {
    name: "Shastav Charging",
    logo: "https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=100&h=100&fit=crop",
    description: "Electric vehicle charging infrastructure solutions.",
    category: "CleanTech",
    stage: "Series A",
    founded: "2020",
    location: "Nagpur, India",
    funding: "₹3.2 Cr",
    employees: "25",
    website: "https://shastavcharging.com",
    story: "Building India's EV charging infrastructure for sustainable transportation.",
    impact: "Installed 100+ charging stations across 5 cities",
    status: "graduated"
  },
  {
    name: "Smilebird",
    logo: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=100&h=100&fit=crop",
    description: "Mental health and wellness platform for holistic well-being.",
    category: "HealthTech",
    stage: "Growth",
    founded: "2021",
    location: "Bangalore, India",
    funding: "₹1.8 Cr",
    employees: "22",
    website: "https://smilebird.in",
    story: "Making mental health support accessible and stigma-free.",
    impact: "Supported 10,000+ individuals in their wellness journey",
    status: "active"
  },
  {
    name: "Hawlt",
    logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
    description: "Logistics and supply chain optimization platform.",
    category: "Logistics",
    stage: "Growth",
    founded: "2020",
    location: "Mumbai, India",
    funding: "₹2.1 Cr",
    employees: "30",
    website: "https://hawlt.com",
    story: "Revolutionizing last-mile delivery with AI-powered logistics.",
    impact: "Reduced delivery costs by 35% for 100+ businesses",
    status: "active"
  },
  {
    name: "Safetech",
    logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop",
    description: "Cybersecurity solutions for small and medium enterprises.",
    category: "CyberSecurity",
    stage: "Scaling",
    founded: "2019",
    location: "Pune, India",
    funding: "₹1.4 Cr",
    employees: "20",
    website: "https://safetech.in",
    story: "Protecting digital assets with affordable enterprise-grade security.",
    impact: "Secured 500+ businesses from cyber threats",
    status: "active"
  },
  {
    name: "EZ Ambulance",
    logo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=100&h=100&fit=crop",
    description: "Emergency medical services platform with GPS tracking.",
    category: "HealthTech",
    stage: "Growth",
    founded: "2020",
    location: "Nagpur, India",
    funding: "₹90 L",
    employees: "15",
    website: "https://ezambulance.com",
    story: "Connecting patients with nearest ambulances in critical situations.",
    impact: "Facilitated 5,000+ emergency medical transports",
    status: "active"
  },
  {
    name: "Prolega",
    logo: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=100&h=100&fit=crop",
    description: "Legal tech platform simplifying legal processes for businesses.",
    category: "LegalTech",
    stage: "Seed",
    founded: "2022",
    location: "Mumbai, India",
    funding: "₹70 L",
    employees: "12",
    website: "https://prolega.in",
    story: "Making legal compliance accessible for startups and SMEs.",
    impact: "Streamlined legal processes for 300+ businesses",
    status: "active"
  },
  {
    name: "Million",
    logo: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=100&h=100&fit=crop",
    description: "Financial literacy and investment platform for millennials.",
    category: "FinTech",
    stage: "Series B",
    founded: "2018",
    location: "Bangalore, India",
    funding: "₹8.5 Cr",
    employees: "45",
    website: "https://million.in",
    story: "Democratizing investment knowledge and opportunities.",
    impact: "Educated 100,000+ users about financial planning",
    status: "graduated"
  },
  {
    name: "The Imperial Lubricants",
    logo: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop",
    description: "High-performance industrial lubricants manufacturing.",
    category: "Manufacturing",
    stage: "Scaling",
    founded: "2019",
    location: "Nagpur, India",
    funding: "₹2.5 Cr",
    employees: "35",
    website: "https://imperiallubricants.com",
    story: "Revolutionizing industrial maintenance with advanced lubricant solutions.",
    impact: "Improved machinery efficiency by 30% for 200+ industries",
    status: "graduated"
  },
  {
    name: "IRA Industries",
    logo: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop",
    description: "Advanced manufacturing solutions for industrial automation.",
    category: "Manufacturing",
    stage: "Growth",
    founded: "2020",
    location: "Nagpur, India",
    funding: "₹1.8 Cr",
    employees: "28",
    website: "https://iraindustries.com",
    story: "Transforming traditional manufacturing with smart automation solutions.",
    impact: "Automated 150+ manufacturing processes across 8 states",
    status: "active"
  },
  {
    name: "Empowr Club",
    logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
    description: "Community platform empowering women entrepreneurs and professionals.",
    category: "Social Impact",
    stage: "Scaling",
    founded: "2021",
    location: "Mumbai, India",
    funding: "₹95 L",
    employees: "16",
    website: "https://empowrclub.com",
    story: "Building a supportive ecosystem for women in business and entrepreneurship.",
    impact: "Empowered 5,000+ women across 12 cities",
    status: "active"
  },
  {
    name: "ShirtUp",
    logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop",
    description: "Custom apparel design and manufacturing platform.",
    category: "Fashion Tech",
    stage: "Growth",
    founded: "2020",
    location: "Bangalore, India",
    funding: "₹1.3 Cr",
    employees: "22",
    website: "https://shirtup.in",
    story: "Democratizing custom apparel design with technology-driven solutions.",
    impact: "Designed 50,000+ custom products for 1,000+ customers",
    status: "active"
  },
  {
    name: "Alentar",
    logo: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=100&h=100&fit=crop",
    description: "Mental health and wellness coaching platform.",
    category: "HealthTech",
    stage: "Seed",
    founded: "2022",
    location: "Pune, India",
    funding: "₹60 L",
    employees: "10",
    website: "https://alentar.in",
    story: "Providing accessible mental health support through certified coaches.",
    impact: "Supported 3,000+ individuals in mental wellness journey",
    status: "active"
  },
  {
    name: "Unboxing Art",
    logo: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=100&h=100&fit=crop",
    description: "Digital art marketplace and creator economy platform.",
    category: "Creative Tech",
    stage: "Growth",
    founded: "2021",
    location: "Delhi, India",
    funding: "₹1.1 Cr",
    employees: "18",
    website: "https://unboxingart.com",
    story: "Connecting artists with art enthusiasts through digital innovation.",
    impact: "Supported 2,000+ artists and facilitated ₹5Cr+ in art sales",
    status: "active"
  },
  {
    name: "EasyWire",
    logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop",
    description: "IoT-based electrical solutions for smart buildings.",
    category: "IoT",
    stage: "Scaling",
    founded: "2019",
    location: "Chennai, India",
    funding: "₹2.2 Cr",
    employees: "32",
    website: "https://easywire.in",
    story: "Making buildings smarter with innovative electrical IoT solutions.",
    impact: "Deployed smart solutions in 200+ buildings across India",
    status: "active"
  },
  {
    name: "Biospectronics",
    logo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=100&h=100&fit=crop",
    description: "Biosensor technology for healthcare diagnostics.",
    category: "MedTech",
    stage: "Series A",
    founded: "2018",
    location: "Hyderabad, India",
    funding: "₹4.5 Cr",
    employees: "38",
    website: "https://biospectronics.com",
    story: "Revolutionizing healthcare diagnostics with advanced biosensor technology.",
    impact: "Enabled faster diagnosis for 100,000+ patients",
    status: "graduated"
  },
  {
    name: "Progressia",
    logo: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=100&h=100&fit=crop",
    description: "AI-powered learning and development platform for corporates.",
    category: "EdTech",
    stage: "Growth",
    founded: "2020",
    location: "Gurgaon, India",
    funding: "₹1.7 Cr",
    employees: "26",
    website: "https://progressia.in",
    story: "Transforming corporate learning with personalized AI-driven solutions.",
    impact: "Trained 25,000+ professionals across 100+ companies",
    status: "active"
  },
  {
    name: "Homiz Clothing",
    logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop",
    description: "Sustainable fashion brand focused on eco-friendly clothing.",
    category: "Fashion",
    stage: "Scaling",
    founded: "2019",
    location: "Jaipur, India",
    funding: "₹1.4 Cr",
    employees: "24",
    website: "https://homizclothing.com",
    story: "Creating sustainable fashion that doesn't compromise on style or ethics.",
    impact: "Prevented 10,000kg+ textile waste and served 15,000+ customers",
    status: "active"
  },
  {
    name: "Rihla",
    logo: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&h=100&fit=crop",
    description: "Travel technology platform for personalized trip planning.",
    category: "Travel Tech",
    stage: "Growth",
    founded: "2021",
    location: "Goa, India",
    funding: "₹1.0 Cr",
    employees: "20",
    website: "https://rihla.travel",
    story: "Making travel planning effortless with AI-powered personalization.",
    impact: "Planned 10,000+ trips and connected 500+ local guides",
    status: "active"
  },
  {
    name: "GearToCare",
    logo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=100&h=100&fit=crop",
    description: "Medical equipment rental and maintenance platform.",
    category: "HealthTech",
    stage: "Seed",
    founded: "2022",
    location: "Kochi, India",
    funding: "₹75 L",
    employees: "14",
    website: "https://geartocare.com",
    story: "Making medical equipment accessible and affordable for healthcare providers.",
    impact: "Served 200+ healthcare facilities across South India",
    status: "active"
  },
  {
    name: "Sigmatronics",
    logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop",
    description: "Electronics design and embedded systems solutions.",
    category: "Electronics",
    stage: "Growth",
    founded: "2020",
    location: "Bangalore, India",
    funding: "₹1.6 Cr",
    employees: "30",
    website: "https://sigmatronics.in",
    story: "Delivering cutting-edge electronics solutions for Industry 4.0.",
    impact: "Designed 100+ electronic systems for 50+ companies",
    status: "active"
  }
];

const successMetrics = [
  { label: "Total Startups", value: "70+", icon: Building, color: "from-blue-400 to-blue-600" },
  { label: "Active Startups", value: "45", icon: Rocket, color: "from-green-400 to-green-600" },
  { label: "Successful Exits", value: "15", icon: TrendingUp, color: "from-purple-400 to-purple-600" },
  { label: "Jobs Created", value: "800+", icon: Users, color: "from-orange-400 to-orange-600" },
  { label: "Total Funding", value: "₹50+ Cr", icon: DollarSign, color: "from-emerald-400 to-emerald-600" },
  { label: "Success Rate", value: "85%", icon: Target, color: "from-rose-400 to-rose-600" }
];

const categories = [
  { name: "All", count: startups.length },
  { name: "HealthTech", count: startups.filter(s => s.category === "HealthTech" || s.category === "MedTech").length },
  { name: "Technology", count: startups.filter(s => s.category === "Engineering" || s.category === "CyberSecurity" || s.category === "IoT" || s.category === "Electronics").length },
  { name: "FinTech", count: startups.filter(s => s.category === "FinTech").length },
  { name: "EdTech", count: startups.filter(s => s.category === "EdTech").length },
  { name: "CleanTech", count: startups.filter(s => s.category === "CleanTech").length },
  { name: "Others", count: startups.filter(s => !["HealthTech", "MedTech", "Engineering", "CyberSecurity", "IoT", "Electronics", "FinTech", "EdTech", "CleanTech"].includes(s.category)).length }
];

export function StartupsPage() {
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
              STARTUPS <span className="gradient-text">INCUBATED</span>
            </motion.h1>
            <motion.p 
              className="text-xl text-muted-foreground max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Discover the innovative companies that have grown from ideas to successful businesses 
              through our comprehensive incubation programs.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {successMetrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="group"
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${metric.color} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <metric.icon className="w-full h-full text-white" />
                    </div>
                    <div className="text-2xl font-black text-foreground mb-1">{metric.value}</div>
                    <div className="text-sm text-muted-foreground">{metric.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Startups Portfolio */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">Our Startup Portfolio</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet the innovative companies that are shaping the future across various industries.
            </p>
          </motion.div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid grid-cols-4 lg:grid-cols-7 mb-12">
              {categories.map((category) => (
                <TabsTrigger key={category.name.toLowerCase()} value={category.name.toLowerCase()}>
                  {category.name} ({category.count})
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="all">
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {startups.map((startup, index) => (
                  <StartupCard key={index} startup={startup} index={index} />
                ))}
              </motion.div>
            </TabsContent>

            {categories.slice(1).map((category) => (
              <TabsContent key={category.name.toLowerCase()} value={category.name.toLowerCase()}>
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  {startups
                    .filter(startup => startup.category === category.name)
                    .map((startup, index) => (
                      <StartupCard key={index} startup={startup} index={index} />
                    ))}
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">Success Stories</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Inspiring journeys of startups that have made significant impact in their respective domains.
            </p>
          </motion.div>

          <div className="space-y-12">
            {startups.filter(s => s.status === "graduated").map((startup, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="border-0 shadow-xl overflow-hidden">
                  <div className="lg:flex">
                    <div className="lg:w-1/3 bg-gradient-to-br from-primary/10 to-blue-600/10 p-8 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 ring-4 ring-primary/20">
                          <img src={startup.logo} alt={startup.name} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">{startup.name}</h3>
                        <Badge variant="secondary" className="mb-4">{startup.category}</Badge>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-center space-x-2">
                            <DollarSign className="h-4 w-4 text-green-500" />
                            <span>{startup.funding} Raised</span>
                          </div>
                          <div className="flex items-center justify-center space-x-2">
                            <Users className="h-4 w-4 text-blue-500" />
                            <span>{startup.employees} Employees</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="lg:w-2/3 p-8">
                      <h4 className="text-xl font-bold text-foreground mb-4">Success Story</h4>
                      <p className="text-muted-foreground mb-6 leading-relaxed">{startup.story}</p>
                      
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg mb-6">
                        <div className="flex items-center space-x-2 mb-2">
                          <Award className="h-5 w-5 text-green-500" />
                          <span className="font-semibold text-green-700">Impact Achieved</span>
                        </div>
                        <p className="text-green-700">{startup.impact}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>Founded {startup.founded}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{startup.location}</span>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Visit Website
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function StartupCard({ startup, index }: { startup: any, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group"
    >
      <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300">
                <img src={startup.logo} alt={startup.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                  {startup.name}
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">{startup.category}</Badge>
                  <Badge 
                    variant={startup.status === "active" ? "default" : "secondary"} 
                    className="text-xs"
                  >
                    {startup.stage}
                  </Badge>
                </div>
              </div>
            </div>
            {startup.status === "graduated" && (
              <Award className="h-5 w-5 text-yellow-500" />
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <CardDescription className="text-sm leading-relaxed">
            {startup.description}
          </CardDescription>
          
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3 text-muted-foreground" />
              <span>{startup.founded}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="h-3 w-3 text-muted-foreground" />
              <span>{startup.location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <DollarSign className="h-3 w-3 text-green-500" />
              <span>{startup.funding}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-3 w-3 text-blue-500" />
              <span>{startup.employees}</span>
            </div>
          </div>

          <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
            <ExternalLink className="h-4 w-4 mr-2" />
            Learn More
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}