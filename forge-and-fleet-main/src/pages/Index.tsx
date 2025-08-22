import { Shield, Target, Users, Database, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Layout/Header";
import Dashboard from "@/components/Dashboard/Dashboard";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-command py-24">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-6">
            <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm">
              <Shield className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            FORGE & FLEET
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-4">
            Military Asset Management System
          </p>
          <p className="text-lg text-white/80 max-w-3xl mx-auto mb-8">
            Streamline logistics, ensure accountability, and maintain transparency 
            across all military assets with our comprehensive command and control platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="tactical" 
              size="lg" 
              className="text-lg px-8"
              onClick={() => {
                document.getElementById('dashboard-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Access Command Center
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 border-white/30 text-white hover:bg-white/10"
              onClick={() => {
                window.open('https://docs.lovable.dev', '_blank');
              }}
            >
              View Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Mission-Critical Capabilities
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced features designed for military precision and operational excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-tactical/20 hover:border-tactical/40 transition-all duration-200">
              <CardHeader>
                <Target className="h-8 w-8 text-tactical mb-2" />
                <CardTitle className="text-xl">Asset Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Real-time monitoring of vehicles, weapons, and equipment across all bases 
                  with comprehensive movement history.
                </p>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center text-sm text-tactical">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Opening & Closing Balances
                  </div>
                  <div className="flex items-center text-sm text-tactical">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Net Movement Calculations
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-command/20 hover:border-command/40 transition-all duration-200">
              <CardHeader>
                <Database className="h-8 w-8 text-command-bright mb-2" />
                <CardTitle className="text-xl">Transfer Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Secure inter-base asset transfers with complete audit trails 
                  and approval workflows.
                </p>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center text-sm text-command-bright">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Multi-Base Coordination
                  </div>
                  <div className="flex items-center text-sm text-command-bright">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Automated Documentation
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-steel-light transition-all duration-200">
              <CardHeader>
                <Users className="h-8 w-8 text-steel mb-2" />
                <CardTitle className="text-xl">Role-Based Access</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Granular security controls ensuring appropriate data access 
                  for Admins, Commanders, and Logistics Officers.
                </p>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center text-sm text-steel">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Three-Tier Security
                  </div>
                  <div className="flex items-center text-sm text-steel">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Audit Logging
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20" id="dashboard-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Command Dashboard
            </h2>
            <p className="text-xl text-muted-foreground">
              Real-time operational overview and asset management
            </p>
          </div>
          
          <Dashboard />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-4">
            <Shield className="h-6 w-6 text-tactical mr-2" />
            <span className="text-lg font-bold text-foreground">FORGE & FLEET</span>
          </div>
          <p className="text-muted-foreground">
            Secure • Reliable • Mission-Ready
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;