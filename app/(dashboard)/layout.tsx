import Sidebar from "@/components/Sidebar";
import HeaderActions from "@/components/HeaderActions";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-zinc-950 text-zinc-50">
            <Sidebar />
            <main className="flex-1 p-8 overflow-y-auto">
                <header className="mb-10">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight text-white">Analytics Overview</h2>
                            <p className="text-zinc-500">Monitor your education platform's performance metrics.</p>
                        </div>
                        <HeaderActions />
                    </div>
                </header>
                {children}
            </main>
        </div>
    );
}
