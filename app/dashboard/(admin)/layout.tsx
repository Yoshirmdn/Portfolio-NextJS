import Sidebar from "@/components/fragments/dashboard/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dash">
      <Sidebar />
      <section className="dash__main">{children}</section>
    </div>
  );
}
