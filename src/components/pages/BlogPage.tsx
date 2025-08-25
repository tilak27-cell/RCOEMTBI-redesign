import React from 'react';
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { 
  Calendar, 
  User, 
  Clock, 
  ArrowRight, 
  Search,
  TrendingUp,
  Lightbulb,
  Users,
  Target,
  BookOpen,
  Star
} from "lucide-react";

const featuredPost = {
  title: "Top Social Media Strategies for Small Businesses in 2025",
  excerpt: "In today's digital-first world, social media has become a cornerstone for business growth. For small businesses, leveraging the right social media strategies can mean the difference between success and being left behind. This article explores the most effective social media approaches for 2025 that can help small businesses thrive in an increasingly competitive digital landscape.",
  author: "RCOEM TBI",
  date: "March 17, 2025",
  readTime: "6 min read",
  category: "Digital Marketing",
  image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&h=400&fit=crop",
  tags: ["Social Media", "Marketing", "Small Business", "2025 Trends"]
};

const blogPosts = [
  {
    title: "Business Ideas for College Students in 2025",
    excerpt: "A business shouldn't always be a groundbreaking invention. The best ideas are the ones that solve real world problems with real life solutions that are more efficient, cost-effective, or accessible than existing options. In this article, we explore practical and innovative business ideas that college students can start with minimal investment while balancing their studies.",
    author: "RCOEM TBI",
    date: "March 3, 2025",
    readTime: "5 min read",
    category: "Entrepreneurship",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=250&fit=crop",
    tags: ["Startup Ideas", "Students", "2025 Trends", "Entrepreneurship"]
  },
  {
    title: "How to Turn Your Passion into a Profitable Business",
    excerpt: "Feeling trapped by the idea of 9-to-5 Job? Want to Turn Your Passion into a Business? Are you a college student feeling stuck in the traditional career path? This guide will show you how to transform what you love into a sustainable business, even with limited resources. Learn practical steps to identify profitable passions and turn them into income streams.",
    author: "RCOEM TBI",
    date: "March 3, 2025",
    readTime: "8 min read",
    category: "Entrepreneurship",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=250&fit=crop",
    tags: ["Passion Projects", "Entrepreneurship", "Career Change", "Side Hustle"]
  },
  {
    title: "Top Business Trends to Watch in 2020-2024",
    excerpt: "The years 2020 to 2024 have been nothing short of extraordinary—a rollercoaster ride from the disruptions of the COVID-19 pandemic to the rapid rise of digital transformation. This comprehensive analysis covers the most significant business trends that have shaped the past few years and continue to influence the future of work, technology, and commerce. From remote work revolution to AI integration, we break down what every entrepreneur needs to know.",
    author: "RCOEM TBI",
    date: "January 24, 2025",
    readTime: "9 min read",
    category: "Business Trends",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=250&fit=crop",
    tags: ["Business Trends", "2024", "Digital Transformation", "Future of Work"]
  },
  {
    title: "Navigating Legal Challenges for Tech Startups",
    excerpt: "Essential legal considerations every tech entrepreneur should know before launching.",
    author: "Legal Advisory Team",
    date: "February 28, 2024",
    readTime: "12 min read",
    category: "Legal & Compliance",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=250&fit=crop",
    tags: ["Legal", "Compliance", "Startup"]
  },
];

const categories = [
  { name: "All Posts", count: blogPosts.length + 1, icon: BookOpen },
  { name: "Success Stories", count: 2, icon: Star },
  { name: "Industry Trends", count: 2, icon: TrendingUp },
  { name: "Funding", count: 1, icon: Target },
  { name: "Team Building", count: 1, icon: Users },
  { name: "Legal & Compliance", count: 1, icon: BookOpen },
  { name: "Sustainability", count: 1, icon: Lightbulb }
];

const popularTags = [
  "Startup", "Innovation", "Technology", "AI", "Funding", "Success Story", 
  "Leadership", "Team Building", "Legal", "Sustainability", "AgriTech", "FinTech"
];

export function BlogPage() {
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
              RCOEM TBI <span className="gradient-text">BLOG</span>
            </motion.h1>
            <motion.p 
              className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Insights, stories, and trends from the world of entrepreneurship and innovation. 
              Stay updated with the latest in startup ecosystem and business strategy.
            </motion.p>
            
            {/* Search Bar */}
            <motion.div 
              className="max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search articles..." 
                  className="pl-10 bg-white border-2 focus:border-primary"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="border-0 shadow-2xl overflow-hidden">
              <div className="lg:flex">
                <div className="lg:w-1/2">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                </div>
                <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                  <Badge className="w-fit mb-4 bg-primary/10 text-primary border-primary">
                    Featured Article
                  </Badge>
                  <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
                    {featuredPost.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredPost.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button className="w-fit gradient-blue text-white">
                    Read Full Article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-4 lg:gap-12">
            {/* Sidebar */}
            <div className="lg:col-span-1 mb-12 lg:mb-0">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-foreground mb-6">Categories</h3>
                <div className="space-y-2 mb-8">
                  {categories.map((category, index) => (
                    <motion.button
                      key={index}
                      className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors duration-200 text-left"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="flex items-center space-x-3">
                        <category.icon className="h-4 w-4" />
                        <span>{category.name}</span>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {category.count}
                      </Badge>
                    </motion.button>
                  ))}
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-6">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag, index) => (
                    <motion.button
                      key={index}
                      className="text-xs"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Badge variant="outline" className="hover:bg-primary hover:text-white transition-colors">
                        {tag}
                      </Badge>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Blog Posts Grid */}
            <div className="lg:col-span-3">
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                {blogPosts.map((post, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                    className="group"
                  >
                    <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                      <div className="relative overflow-hidden">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-white/90 text-foreground">
                            {post.category}
                          </Badge>
                        </div>
                      </div>
                      
                      <CardHeader>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300 leading-tight">
                          {post.title}
                        </CardTitle>
                        <CardDescription className="text-base leading-relaxed">
                          {post.excerpt}
                        </CardDescription>
                      </CardHeader>
                      
                      <CardContent className="space-y-4">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <User className="h-3 w-3" />
                            <span>{post.author}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-3 w-3" />
                            <span>{post.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {post.tags.map((tag, tagIndex) => (
                            <Badge key={tagIndex} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                          Read More
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>

              {/* Load More Button */}
              <motion.div 
                className="text-center mt-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Button size="lg" variant="outline" className="hover:bg-primary hover:text-white transition-colors">
                  Load More Articles
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-24 bg-gradient-to-r from-primary to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Stay Updated</h2>
            <p className="text-xl text-blue-100 mb-8">
              Subscribe to our newsletter and get the latest insights on entrepreneurship, 
              startup trends, and success stories delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                placeholder="Enter your email" 
                className="bg-white text-foreground flex-1"
              />
              <Button variant="secondary" className="bg-white text-primary hover:bg-gray-100">
                Subscribe
              </Button>
            </div>
            <p className="text-sm text-blue-200 mt-4">
              Join 1000+ entrepreneurs who read our weekly newsletter.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}