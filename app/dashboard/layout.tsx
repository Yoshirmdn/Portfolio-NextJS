import "@/styles/dashboard.css";

export default function DashboardRoot({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="dash-root">{children}</div>;
}
