import DashboardLayout from "../../../components/layout/DashboardLayout";
import PageContainer from "../../../components/common/PageContainer";

function Dashboard() {
  return (
    <DashboardLayout>
      <PageContainer title="Dashboard Overview">
        <p className="text-gray-700">
          Welcome to the dashboard. This is the main content area.
        </p>
      </PageContainer>
    </DashboardLayout>
  );
}

export default Dashboard;
