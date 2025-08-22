import { Shield, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-card border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <Shield className="h-8 w-8 text-tactical" />
            <div>
              <h1 className="text-xl font-bold text-foreground">FORGE & FLEET</h1>
              <p className="text-xs text-muted-foreground">Military Asset Management</p>
            </div>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/dashboard" className="text-steel-light hover:text-tactical transition-colors">Dashboard</Link>
          <Link to="/purchases" className="text-steel-light hover:text-tactical transition-colors">Purchases</Link>
          <Link to="/transfers" className="text-steel-light hover:text-tactical transition-colors">Transfers</Link>
          <Link to="/assignments" className="text-steel-light hover:text-tactical transition-colors">Assignments</Link>
        </nav>
        
        <div className="flex items-center space-x-3">
          <div className="hidden md:block text-right">
            <p className="text-sm font-medium text-foreground">CDR. SMITH</p>
            <p className="text-xs text-tactical">Base Commander</p>
          </div>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => {
              alert('User profile menu coming soon! This will show profile options and settings.');
            }}
          >
            <User className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={() => {
              alert('Mobile menu coming soon! This will show navigation options.');
            }}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;