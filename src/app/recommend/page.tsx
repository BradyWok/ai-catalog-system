import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, ArrowRight, CheckCircle } from "lucide-react";

export default function RecommendPage() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">AI Stack Recommender</h1>
          <p className="text-gray-600">Tell us about your project and get personalized AI recommendations</p>
        </div>

        {/* Wizard Steps */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          {["Project Details", "Requirements", "Recommendations"].map((step, index) => (
            <div key={step} className="flex items-center">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-semibold">
                {index + 1}
              </div>
              <span className="ml-2 text-sm font-medium">{step}</span>
              {index < 2 && <ArrowRight className="ml-4 h-4 w-4 text-gray-400" />}
            </div>
          ))}
        </div>

        {/* Project Details Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Lightbulb className="mr-2 h-5 w-5 text-blue-500" />
              Project Details
            </CardTitle>
            <CardDescription>
              Describe your project and goals to get started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="project-name">Project Name</Label>
              <Input id="project-name" placeholder="e.g., Customer Support Chatbot" />
            </div>
            
            <div>
              <Label htmlFor="description">Project Description</Label>
              <Input 
                id="description" 
                placeholder="Describe what you are building and what problems you are trying to solve..."
              />
            </div>

            <div>
              <Label htmlFor="industry">Industry/Use Case</Label>
              <Input id="industry" placeholder="e.g., E-commerce, Healthcare, Education" />
            </div>

            <div>
              <Label htmlFor="budget">Budget Range</Label>
              <select className="w-full p-2 border border-gray-300 rounded-md">
                <option>Under $100/month</option>
                <option>$100-500/month</option>
                <option>$500-2000/month</option>
                <option>$2000+/month</option>
              </select>
            </div>

            <div>
              <Label htmlFor="timeline">Timeline</Label>
              <select className="w-full p-2 border border-gray-300 rounded-md">
                <option>1-2 weeks</option>
                <option>1-2 months</option>
                <option>3-6 months</option>
                <option>6+ months</option>
              </select>
            </div>

            <Button className="w-full">
              Get Recommendations
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        {/* Sample Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>Sample Recommendations</CardTitle>
            <CardDescription>
              Here is what a typical recommendation might look like
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">Language Model</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">GPT-4 Turbo</span>
                  </div>
                  <Badge variant="outline">OpenAI</Badge>
                  <p className="text-xs text-gray-600">Best for complex reasoning and instruction following</p>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">Vector Database</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Pinecone</span>
                  </div>
                  <Badge variant="outline">Vector DB</Badge>
                  <p className="text-xs text-gray-600">Fast similarity search for knowledge retrieval</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
