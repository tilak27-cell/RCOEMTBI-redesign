import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { motion } from "motion/react";
import { Recycle, Users, Cog, BarChart3, Lightbulb, Plus } from "lucide-react";
import objectivesImage from "figma:asset/1908c8da7bffd3dca29b5977b0db5216d92a6cc4.png";

const objectives = [
  {
    title: "Eco-System",
    description: "Nurturing Innovation and Startups in the region that will drive sustainable economic growth and employment.",
    icon: Recycle,
    color: "from-green-400 to-green-600"
  },
  {
    title: "Venture Creation",
    description: "To inculcate entrepreneurship and new venture creation based on innovative technology.",
    icon: Users,
    color: "from-blue-400 to-blue-600"
  },
  {
    title: "Technology Commercialization",
    description: "To provide a platform for speedy Commercialization of technologies developed in the host institution.",
    icon: Cog,
    color: "from-purple-400 to-purple-600"
  },
  {
    title: "Business Development",
    description: "Supporting startups with comprehensive business development strategies and market entry planning.",
    icon: BarChart3,
    color: "from-orange-400 to-orange-600"
  },
  {
    title: "Innovation Hub",
    description: "Creating a collaborative environment where innovative ideas can flourish and transform into viable businesses.",
    icon: Lightbulb,
    color: "from-yellow-400 to-yellow-600"
  },
  {
    title: "Network Expansion",
    description: "Building strong networks with industry partners, investors, and mentors to support startup growth.",
    icon: Plus,
    color: "from-pink-400 to-pink-600"
  }
];

export function ObjectivesSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            OUR OBJECTIVES
          </motion.h2>
          <motion.div 
            className="w-24 h-1 bg-gradient-to-r from-primary to-blue-600 mx-auto rounded-full mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          />
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            We are committed to fostering innovation and entrepreneurship through comprehensive support systems and strategic partnerships.
          </motion.p>
        </motion.div>

        {/* Objectives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {objectives.map((objective, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm group-hover:bg-white">
                <CardHeader className="text-center pb-4">
                  <motion.div 
                    className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${objective.color} p-5 mb-6 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <objective.icon className="w-full h-full text-white" />
                  </motion.div>
                  <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {objective.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    {objective.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <button className="px-8 py-4 bg-gradient-to-r from-primary to-blue-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:from-primary hover:to-blue-700">
              Learn More About Our Vision
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}