import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Brain, Sparkles, Zap, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Index = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setIsAuthenticated(true);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate("/dashboard");
    } else {
      navigate("/auth");
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl animate-glow-pulse" />
      </div>

      {/* Hero Section */}
      <div className="relative z-10">
        <div className="container mx-auto px-6 py-20">
          <div className="text-center max-w-4xl mx-auto space-y-8 animate-fade-in">
            {/* Logo */}
            <div className="inline-flex items-center justify-center w-20 h-20 mb-4 rounded-2xl bg-card border-2 border-primary shadow-glow-lg animate-glow-pulse">
              <Brain className="w-10 h-10 text-primary" />
            </div>

            {/* Title */}
            <h1 className="text-6xl md:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                SecondBrain OS
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto">
              Your personal AI memory system. Capture ideas, notes, and insights — 
              then recall them instantly through natural language.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-slide-up">
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="bg-primary text-primary-foreground hover:shadow-glow-lg text-lg px-8 py-6"
              >
                {isAuthenticated ? "Open Dashboard" : "Get Started"}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary/30 hover:border-primary hover:shadow-glow text-lg px-8 py-6"
                onClick={() => navigate("/auth")}
              >
                {isAuthenticated ? "Sign Out" : "Sign In"}
              </Button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-24 max-w-6xl mx-auto">
            <Card className="p-8 bg-card/50 border-primary/30 hover:border-primary/50 hover:shadow-glow transition-all duration-300 animate-slide-up delay-100">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">AI-Powered Insights</h3>
              <p className="text-muted-foreground">
                Automatically summarize and tag your notes using advanced LLM technology.
              </p>
            </Card>

            <Card className="p-8 bg-card/50 border-accent/30 hover:border-accent/50 hover:shadow-glow-purple transition-all duration-300 animate-slide-up delay-200">
              <div className="w-12 h-12 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Semantic Search</h3>
              <p className="text-muted-foreground">
                Ask questions naturally and get contextual answers from your entire knowledge base.
              </p>
            </Card>

            <Card className="p-8 bg-card/50 border-secondary/30 hover:border-secondary/50 hover:shadow-glow transition-all duration-300 animate-slide-up delay-300">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 border border-secondary/30 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Secure & Private</h3>
              <p className="text-muted-foreground">
                Your thoughts stay yours. End-to-end encryption with user authentication.
              </p>
            </Card>
          </div>

          {/* Use Cases */}
          <div className="mt-24 text-center max-w-3xl mx-auto animate-fade-in">
            <h2 className="text-3xl font-bold mb-6">
              Perfect for{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Knowledge Workers
              </span>
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {["Creators", "Students", "Researchers", "Developers", "Writers", "Entrepreneurs"].map((role) => (
                <div
                  key={role}
                  className="px-6 py-3 bg-card border border-primary/20 rounded-full text-sm hover:border-primary/50 hover:shadow-glow transition-all duration-300"
                >
                  {role}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 mt-20">
        <div className="container mx-auto px-6 py-8">
          <p className="text-center text-sm text-muted-foreground">
            SecondBrain OS • Empowering your digital memory
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
