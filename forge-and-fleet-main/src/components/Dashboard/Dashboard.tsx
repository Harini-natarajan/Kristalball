import { 
  Package, 
  TrendingUp, 
  ArrowRightLeft, 
  Users, 
  AlertTriangle,
  Filter
} from "lucide-react";
import MetricsCard from "./MetricsCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Dashboard = () => {
  const handleNetMovementClick = () => {
    // TODO: Open detailed movement popup
    console.log("Opening net movement details...");
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Command Dashboard</h1>
          <p className="text-muted-foreground">Real-time asset tracking and logistics overview</p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => {
              alert('Filter functionality coming soon! This will open filter options for Date, Base, and Equipment Type.');
            }}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <Button 
            variant="default"
            onClick={() => {
              alert('Report generation started! This will compile all asset data into a comprehensive report.');
            }}
          >
            Generate Report
          </Button>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          title="Opening Balance"
          value="2,847"
          subtitle="Total assets at period start"
          icon={Package}
          variant="default"
        />
        <MetricsCard
          title="Closing Balance"
          value="3,156"
          subtitle="+309 from opening"
          icon={TrendingUp}
          variant="tactical"
        />
        <MetricsCard
          title="Net Movement"
          value="+309"
          subtitle="Click for breakdown"
          icon={ArrowRightLeft}
          variant="command"
          clickable={true}
          onClick={handleNetMovementClick}
        />
        <MetricsCard
          title="Assignments"
          value="1,247"
          subtitle="Assets currently assigned"
          icon={Users}
          variant="default"
        />
      </div>

      {/* Additional Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricsCard
          title="Purchases (30d)"
          value="458"
          subtitle="Recent acquisitions"
          icon={Package}
          variant="tactical"
        />
        <MetricsCard
          title="Transfers (30d)"
          value="127"
          subtitle="Inter-base movements"
          icon={ArrowRightLeft}
          variant="command"
        />
        <MetricsCard
          title="Expended Assets"
          value="89"
          subtitle="Requires attention"
          icon={AlertTriangle}
          variant="default"
        />
      </div>

      {/* Recent Activity Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-tactical" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium text-foreground">M4A1 Rifles - Transfer Complete</p>
                <p className="text-sm text-muted-foreground">Fort Alpha → Fort Bravo • 25 units • 2 hours ago</p>
              </div>
              <div className="text-tactical font-medium">+25</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium text-foreground">HMMWV Purchase Approved</p>
                <p className="text-sm text-muted-foreground">Fort Charlie • 12 vehicles • 4 hours ago</p>
              </div>
              <div className="text-command-bright font-medium">+12</div>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium text-foreground">Ammunition Assignment</p>
                <p className="text-sm text-muted-foreground">Delta Squad • 5,000 rounds • 6 hours ago</p>
              </div>
              <div className="text-steel font-medium">-5,000</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;