import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Lightbulb, MessageSquare, Play, ArrowRight, Star, Zap } from "lucide-react";

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <div className="text-center py-16 px-4">
        <h1 className="text-5xl font-bold mb-6">
          Discover, Compare, and Implement
          <span className="text-blue-600 block">AI Solutions</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          The comprehensive catalog of AI models, tools, and services. Get personalized recommendations, 
          build prompts, and deploy your AI stack with confidence.
        </p>
        
        {/* Hero Search */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search AI models, tools, services..."
              className="pl-12 py-6 text-lg"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-lg px-8 py-6">
            Browse Catalog
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-6">
            Get Recommendations
            <Lightbulb className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <Card className="text-center hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <Search className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Smart Search</h3>
            <p className="text-gray-600">Find the perfect AI solution with advanced filtering and semantic search</p>
          </CardContent>
        </Card>

        <Card className="text-center hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <Lightbulb className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">AI Recommendations</h3>
            <p className="text-gray-600">Get personalized stack recommendations based on your project needs</p>
          </CardContent>
        </Card>

        <Card className="text-center hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <MessageSquare className="h-12 w-12 text-purple-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Prompt Studio</h3>
            <p className="text-gray-600">Build, test, and optimize your AI prompts with our visual builder</p>
          </CardContent>
        </Card>

        <Card className="text-center hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <Play className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Deploy & Run</h3>
            <p className="text-gray-600">Follow our checklist to deploy your AI stack with confidence</p>
          </CardContent>
        </Card>
      </div>

      {/* Popular Items */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Popular AI Solutions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "GPT-4 Turbo", provider: "OpenAI", rating: 4.9, category: "Language Model" },
            { name: "Claude 3.5 Sonnet", provider: "Anthropic", rating: 4.8, category: "Language Model" },
            { name: "Pinecone Vector DB", provider: "Pinecone", rating: 4.7, category: "Vector Database" },
            { name: "LangChain Framework", provider: "LangChain", rating: 4.6, category: "Development Tool" },
            { name: "Hugging Face Hub", provider: "Hugging Face", rating: 4.8, category: "Model Hub" },
            { name: "Replicate", provider: "Replicate", rating: 4.5, category: "Model Deployment" }
          ].map((item) => (
            <Card key={item.name} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <CardDescription>{item.provider}</CardDescription>
                  </div>
                  <Badge variant="secondary">{item.category}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{item.rating}</span>
                  </div>
                  <Button size="sm" variant="outline">View Details</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center py-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
        <h2 className="text-3xl font-bold mb-4">Ready to Build Your AI Stack?</h2>
        <p className="text-xl text-gray-600 mb-8">
          Join thousands of developers building the future with AI
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-lg px-8 py-6">
            <Zap className="mr-2 h-5 w-5" />
            Get Started Free
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-6">
            View Documentation
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}
