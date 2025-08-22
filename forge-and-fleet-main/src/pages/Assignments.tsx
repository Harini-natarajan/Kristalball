import { Users, UserCheck, AlertTriangle, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Header from "@/components/Layout/Header";

const Assignments = () => {
  const mockAssignments = [
    {
      id: "ASG-001",
      date: "2024-01-16",
      equipment: "M4A1 Rifle",
      serialNumber: "M4-2024-001",
      assignedTo: "PVT. Anderson",
      unit: "Alpha Squad",
      base: "Fort Alpha",
      status: "Active",
      assignedBy: "SGT. Martinez"
    },
    {
      id: "ASG-002",
      date: "2024-01-15", 
      equipment: "Night Vision Goggles",
      serialNumber: "NVG-2024-045",
      assignedTo: "CPL. Davis",
      unit: "Bravo Team",
      base: "Fort Bravo",
      status: "Active",
      assignedBy: "LT. Johnson"
    },
    {
      id: "ASG-003",
      date: "2024-01-14",
      equipment: "Communication Radio",
      serialNumber: "RAD-2024-089",
      assignedTo: "SGT. Wilson",
      unit: "Charlie Squad",
      base: "Fort Charlie", 
      status: "Returned",
      assignedBy: "CDR. Smith"
    }
  ];

  const mockExpended = [
    {
      id: "EXP-001",
      date: "2024-01-15",
      equipment: "5.56mm Ammunition",
      quantity: 500,
      expendedBy: "Alpha Squad",
      mission: "Training Exercise Alpha",
      base: "Fort Alpha",
      authorizedBy: "CDR. Johnson"
    },
    {
      id: "EXP-002",
      date: "2024-01-14",
      equipment: "40mm Grenades", 
      quantity: 25,
      expendedBy: "Bravo Team",
      mission: "Live Fire Exercise",
      base: "Fort Bravo",
      authorizedBy: "LT. Martinez"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Assignments & Expenditures</h1>
            <p className="text-muted-foreground">Track asset assignments to personnel and expenditure records</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => alert('New assignment form coming soon!')}>
              <UserCheck className="h-4 w-4 mr-2" />
              New Assignment
            </Button>
            <Button variant="tactical" onClick={() => alert('Record expenditure form coming soon!')}>
              <Plus className="h-4 w-4 mr-2" />
              Record Expenditure
            </Button>
          </div>
        </div>

        {/* Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Search & Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search assignments..." 
                  className="pl-10"
                  onChange={(e) => console.log('Search:', e.target.value)}
                />
              </div>
              <Input 
                type="date" 
                placeholder="Assignment date"
                onChange={(e) => console.log('Date:', e.target.value)}
              />
              <Button variant="outline" onClick={() => alert('Personnel filters coming soon!')}>
                <Users className="h-4 w-4 mr-2" />
                Personnel Filter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Assignments Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-tactical" />
              Active Assignments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAssignments.map((assignment) => (
                <div key={assignment.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-foreground">{assignment.equipment}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          assignment.status === 'Active' 
                            ? 'bg-tactical/20 text-tactical' 
                            : 'bg-steel/20 text-steel'
                        }`}>
                          {assignment.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground mb-2">
                        <div>
                          <span className="font-medium">Serial:</span> {assignment.serialNumber}
                        </div>
                        <div>
                          <span className="font-medium">Assigned to:</span> {assignment.assignedTo}
                        </div>
                        <div>
                          <span className="font-medium">Unit:</span> {assignment.unit}
                        </div>
                        <div>
                          <span className="font-medium">Base:</span> {assignment.base}
                        </div>
                      </div>
                      
                      <div className="text-xs text-muted-foreground">
                        Assigned by {assignment.assignedBy} on {assignment.date}
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      {assignment.status === 'Active' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => alert(`Processing return for ${assignment.id}`)}
                        >
                          Process Return
                        </Button>
                      )}
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => alert(`Viewing details for ${assignment.id}`)}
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

        {/* Expenditures Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-command-bright" />
              Recent Expenditures
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockExpended.map((expenditure) => (
                <div key={expenditure.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">{expenditure.equipment}</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground mb-2">
                        <div>
                          <span className="font-medium">Quantity:</span> {expenditure.quantity.toLocaleString()}
                        </div>
                        <div>
                          <span className="font-medium">Expended by:</span> {expenditure.expendedBy}
                        </div>
                        <div>
                          <span className="font-medium">Mission:</span> {expenditure.mission}
                        </div>
                        <div>
                          <span className="font-medium">Base:</span> {expenditure.base}
                        </div>
                      </div>
                      
                      <div className="text-xs text-muted-foreground">
                        Authorized by {expenditure.authorizedBy} on {expenditure.date}
                      </div>
                    </div>
                    
                    <div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => alert(`Viewing expenditure details for ${expenditure.id}`)}
                      >
                        View Report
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

export default Assignments;