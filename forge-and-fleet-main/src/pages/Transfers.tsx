import { ArrowRightLeft, Plus, Search, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Header from "@/components/Layout/Header";

const Transfers = () => {
  const mockTransfers = [
    {
      id: "TRF-001",
      date: "2024-01-16",
      equipment: "M4A1 Rifles",
      quantity: 25,
      fromBase: "Fort Alpha",
      toBase: "Fort Bravo",
      status: "In Transit",
      requestedBy: "CDR. Johnson",
      eta: "2024-01-18"
    },
    {
      id: "TRF-002",
      date: "2024-01-14", 
      equipment: "Night Vision Goggles",
      quantity: 15,
      fromBase: "Fort Bravo",
      toBase: "Fort Charlie",
      status: "Completed",
      requestedBy: "LT. Smith",
      eta: "2024-01-15"
    },
    {
      id: "TRF-003",
      date: "2024-01-13",
      equipment: "Communication Radios",
      quantity: 30,
      fromBase: "Fort Charlie", 
      toBase: "Fort Alpha",
      status: "Pending Approval",
      requestedBy: "SGT. Wilson",
      eta: "2024-01-20"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className="h-4 w-4 text-tactical" />;
      case 'In Transit':
        return <ArrowRightLeft className="h-4 w-4 text-command-bright" />;
      default:
        return <Clock className="h-4 w-4 text-steel" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Asset Transfers</h1>
            <p className="text-muted-foreground">Manage inter-base asset movements and transfers</p>
          </div>
          <Button variant="tactical" onClick={() => alert('New transfer request form coming soon!')}>
            <Plus className="h-4 w-4 mr-2" />
            New Transfer
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Search & Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search transfers..." 
                  className="pl-10"
                  onChange={(e) => console.log('Search:', e.target.value)}
                />
              </div>
              <Input 
                type="date" 
                placeholder="Transfer date"
                onChange={(e) => console.log('Date:', e.target.value)}
              />
              <Button variant="outline" onClick={() => alert('Status filters coming soon!')}>
                <Clock className="h-4 w-4 mr-2" />
                Status Filter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Transfers Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRightLeft className="h-5 w-5 text-tactical" />
              Transfer History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTransfers.map((transfer) => (
                <div key={transfer.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="font-semibold text-foreground">{transfer.equipment}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                          transfer.status === 'Completed' 
                            ? 'bg-tactical/20 text-tactical'
                            : transfer.status === 'In Transit'
                            ? 'bg-command/20 text-command-bright' 
                            : 'bg-steel/20 text-steel'
                        }`}>
                          {getStatusIcon(transfer.status)}
                          {transfer.status}
                        </span>
                      </div>
                      
                      {/* Transfer Route */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="bg-muted px-3 py-1 rounded-md text-sm font-medium">
                          {transfer.fromBase}
                        </div>
                        <ArrowRightLeft className="h-4 w-4 text-muted-foreground" />
                        <div className="bg-muted px-3 py-1 rounded-md text-sm font-medium">
                          {transfer.toBase}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                        <div>
                          <span className="font-medium">ID:</span> {transfer.id}
                        </div>
                        <div>
                          <span className="font-medium">Date:</span> {transfer.date}
                        </div>
                        <div>
                          <span className="font-medium">Quantity:</span> {transfer.quantity}
                        </div>
                        <div>
                          <span className="font-medium">Requested by:</span> {transfer.requestedBy}
                        </div>
                      </div>
                      
                      {transfer.status !== 'Completed' && (
                        <div className="mt-2 text-sm">
                          <span className="font-medium text-command-bright">ETA:</span> {transfer.eta}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => alert(`Tracking transfer ${transfer.id}`)}
                      >
                        Track Transfer
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => alert(`Viewing details for ${transfer.id}`)}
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

export default Transfers;