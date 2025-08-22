import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface MetricsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "default" | "tactical" | "command";
  clickable?: boolean;
  onClick?: () => void;
}

const MetricsCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  variant = "default",
  clickable = false,
  onClick 
}: MetricsCardProps) => {
  const variantClasses = {
    default: "border-border hover:border-steel-light",
    tactical: "border-tactical/20 bg-gradient-to-br from-card to-tactical/5 hover:border-tactical/40",
    command: "border-command/20 bg-gradient-to-br from-card to-command/5 hover:border-command/40"
  };

  const iconClasses = {
    default: "text-steel",
    tactical: "text-tactical",
    command: "text-command-bright"
  };

  return (
    <Card 
      className={`${variantClasses[variant]} transition-all duration-200 ${
        clickable ? "cursor-pointer hover:shadow-tactical" : ""
      }`}
      onClick={clickable ? onClick : undefined}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={`h-4 w-4 ${iconClasses[variant]}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  );
};

export default MetricsCard;