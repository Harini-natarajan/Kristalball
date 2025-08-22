import { Package, Plus, Search, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Header from "@/components/Layout/Header";

const Purchases = () => {
  const mockPurchases = [
    {
      id: "PUR-001",
      date: "2024-01-15",
      equipment: "M4A1 Rifles",
      quantity: 50,
      base: "Fort Alpha",
      status: "Completed",
      value: "$125,000"
    },
    {
      id: "PUR-002", 
      date: "2024-01-12",
      equipment: "HMMWV Vehicles",
      quantity: 12,
      base: "Fort Bravo",
      status: "Pending",
      value: "$2,400,000"
    },
    {
      id: "PUR-003",
      date: "2024-01-10",
      equipment: "5.56mm Ammunition",
      quantity: 10000,
      base: "Fort Charlie",
      status: "Completed", 
      value: "$45,000"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Purchases</h1>
            <p className="text-muted-foreground">Manage and track asset purchases across all bases</p>
          </div>
          <Button variant="tactical" onClick={() => alert('New purchase form coming soon!')}>
            <Plus className="h-4 w-4 mr-2" />
            New Purchase
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Search & Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search purchases..." 
                  className="pl-10"
                  onChange={(e) => console.log('Search:', e.target.value)}
                />
              </div>
              <Input 
                type="date" 
                placeholder="Date from"
                onChange={(e) => console.log('Date from:', e.target.value)}
              />
              <Input 
                type="date" 
                placeholder="Date to"
                onChange={(e) => console.log('Date to:', e.target.value)}
              />
              <Button variant="outline" onClick={() => alert('Advanced filters coming soon!')}>
                <MapPin className="h-4 w-4 mr-2" />
                Base Filter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Purchases Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-tactical" />
              Purchase History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockPurchases.map((purchase) => (
                <div key={purchase.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-foreground">{purchase.equipment}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          purchase.status === 'Completed' 
                            ? 'bg-tactical/20 text-tactical' 
                            : 'bg-command/20 text-command-bright'
                        }`}>
                          {purchase.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                        <div>
                          <span className="font-medium">ID:</span> {purchase.id}
                        </div>
                        <div>
                          <span className="font-medium">Date:</span> {purchase.date}
                        </div>
                        <div>
                          <span className="font-medium">Base:</span> {purchase.base}
                        </div>
                        <div>
                          <span className="font-medium">Quantity:</span> {purchase.quantity.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-foreground">{purchase.value}</p>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => alert(`Viewing details for ${purchase.id}`)}
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Purchases;