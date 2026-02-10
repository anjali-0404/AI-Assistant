import { Button } from "@/components/ui/button";
import { ShieldCheck, ArrowRight, Zap, Globe, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="font-serif font-bold text-2xl text-foreground">ShadowAI</span>
          </div>
          <Button onClick={handleLogin} className="rounded-full px-6 font-medium">
            Log In / Sign Up
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
        
        <div className="container mx-auto max-w-6xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6 leading-tight"
          >
            Write Without <span className="text-primary relative inline-block">
              Bias
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Detect unconscious bias in your writing instantly. ShadowAI helps you craft more inclusive, neutral, and professional content with advanced AI analysis.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" onClick={handleLogin} className="rounded-full px-8 h-14 text-lg shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:-translate-y-1">
              Start Analyzing for Free <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg border-2">
              View Demo
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-muted/30 border-t border-border/50">
        <div className="container mx-auto max-w-6xl px-4">
           <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: "Instant Detection",
                  desc: "Get immediate feedback on potential biases in gender, age, culture, and more."
                },
                {
                  icon: Users,
                  title: "Inclusive Suggestions",
                  desc: "Receive AI-powered rewrites that maintain your message while expanding your audience."
                },
                {
                  icon: Globe,
                  title: "Global Context",
                  desc: "Understand cultural nuances that standard spell-checkers miss completely."
                }
              ].map((feature, idx) => (
                <div key={idx} className="bg-card p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-serif mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>
      
      {/* Trust Footer */}
      <footer className="py-12 border-t border-border/50 text-center text-muted-foreground">
        <p>© 2025 ShadowAI. Promoting inclusive communication.</p>
      </footer>
    </div>
  );
}
