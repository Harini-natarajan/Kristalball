import Dashboard from "@/components/Dashboard/Dashboard";
import Header from "@/components/Layout/Header";

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <Dashboard />
      </div>
    </div>
  );
};

export default DashboardPage;