import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Lightbulb, Users, Target, Rocket, BookOpen, Award } from "lucide-react";

const features = [
  {
    name: 'Innovation Labs',
    description: 'State-of-the-art facilities equipped with cutting-edge technology for research and development.',
    icon: Lightbulb,
  },
  {
    name: 'Mentorship Program',
    description: 'Connect with industry experts and successful entrepreneurs who guide your startup journey.',
    icon: Users,
  },
  {
    name: 'Market Access',
    description: 'Strategic partnerships and networks to help you reach your target market effectively.',
    icon: Target,
  },
  {
    name: 'Funding Support',
    description: 'Access to seed funding, venture capital, and government grants for your startup.',
    icon: Rocket,
  },
  {
    name: 'Skill Development',
    description: 'Comprehensive training programs and workshops to enhance entrepreneurial skills.',
    icon: BookOpen,
  },
  {
    name: 'Recognition',
    description: 'Platform to showcase your innovations and gain recognition in the startup ecosystem.',
    icon: Award,
  },
];

export function FeaturesSection() {
  return (
    <div className="py-12 bg-white" id="programs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-3xl sm:text-4xl">
            <span className="block">Why Choose</span>
            <span className="block text-primary">RCOEM TBI?</span>
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-muted-foreground lg:mx-auto">
            We provide comprehensive support to transform your innovative ideas into successful businesses.
          </p>
        </div>

        <div className="mt-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.name} className="relative hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="ml-4">
                      <CardTitle className="text-lg">{feature.name}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}