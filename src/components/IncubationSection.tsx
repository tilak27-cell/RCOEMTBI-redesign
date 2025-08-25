import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { CheckCircle, ArrowRight } from "lucide-react";

const steps = [
  {
    step: '01',
    title: 'Application',
    description: 'Submit your innovative idea through our online application portal.',
    features: ['Business Plan Review', 'Team Assessment', 'Market Analysis']
  },
  {
    step: '02',
    title: 'Evaluation',
    description: 'Our expert panel evaluates your application based on innovation and feasibility.',
    features: ['Expert Review', 'Pitch Presentation', 'Technical Assessment']
  },
  {
    step: '03',
    title: 'Incubation',
    description: 'Selected startups enter our comprehensive 12-month incubation program.',
    features: ['Workspace Access', 'Mentorship', 'Funding Support']
  },
  {
    step: '04',
    title: 'Launch',
    description: 'Graduate with a market-ready product and ongoing support network.',
    features: ['Product Launch', 'Market Entry', 'Alumni Network']
  },
];

export function IncubationSection() {
  return (
    <div className="py-16 bg-white" id="incubation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl">
            <span className="block">Incubation</span>
            <span className="block text-primary">Process</span>
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-muted-foreground mx-auto">
            From idea to market - our structured approach ensures your startup success.
          </p>
        </div>

        <div className="mt-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.step} className="relative">
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                        {step.step}
                      </div>
                      {index < steps.length - 1 && (
                        <ArrowRight className="h-5 w-5 text-muted-foreground hidden lg:block" />
                      )}
                    </div>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base mb-4">
                      {step.description}
                    </CardDescription>
                    <ul className="space-y-2">
                      {step.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}