import MetricCard from "@/components/MetricCard";
import MonthlyEnrollmentChart from "@/components/charts/MonthlyEnrollmentChart";
import EnrollmentStatusChart from "@/components/charts/EnrollmentStatusChart";
import { Users, BookOpen, Clock, BadgeCent } from "lucide-react";
import DashboardFilters from "@/components/DashboardFilters";

async function getAnalyticsData(year?: string, category?: string) {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    try {
        const queryParams = new URLSearchParams();
        if (year) queryParams.set('year', year);
        if (category) queryParams.set('category', category);
        const queryStr = queryParams.toString() ? `?${queryParams.toString()}` : '';

        const [enrollmentsRes, statusRes, overviewRes] = await Promise.all([
            fetch(`${baseUrl}/api/analytics/monthly-enrollments${queryStr}`, { cache: 'no-store' }),
            fetch(`${baseUrl}/api/analytics/enrollment-status${queryStr}`, { cache: 'no-store' }),
            fetch(`${baseUrl}/api/analytics/overview${queryStr}`, { cache: 'no-store' }),
        ]);

        const enrollments = await enrollmentsRes.json();
        const status = await statusRes.json();
        const overview = await overviewRes.json();

        return { enrollments, status, overview };
    } catch (error) {
        console.warn("Could not fetch database data, using empty sets", error);
        return {
            enrollments: [],
            status: [],
            overview: { UniqueStudents: 0, ActiveCourses: 0, TotalRevenue: 0, CompletionRate: 0 }
        };
    }
}

export default async function DashboardPage(props: { searchParams: Promise<{ year?: string, category?: string }> }) {
    const searchParams = await props.searchParams;
    const year = searchParams.year || '2025';
    const category = searchParams.category || '';

    const { enrollments, status, overview } = await getAnalyticsData(year, category);

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard
                    title="Total Students"
                    value={overview.UniqueStudents.toLocaleString()}
                    change="+0%"
                    trend="up"
                    icon={Users}
                />
                <MetricCard
                    title="Active Courses"
                    value={overview.ActiveCourses.toString()}
                    change="+0"
                    trend="up"
                    icon={BookOpen}
                />
                <MetricCard
                    title="Completion Rate"
                    value={`${overview.CompletionRate}%`}
                    change="0%"
                    trend="up"
                    icon={Clock}
                />
                <MetricCard
                    title="Total Revenue"
                    value={`$${Number(overview.TotalRevenue).toLocaleString()}`}
                    change="+0%"
                    trend="up"
                    icon={BadgeCent}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold text-white">Enrollment Growth</h3>
                            <p className="text-sm text-zinc-500">Monthly breakdown of student enrollments.</p>
                        </div>
                        <div className="flex gap-2">
                            <DashboardFilters currentYear={year} />
                        </div>
                    </div>
                    <MonthlyEnrollmentChart data={enrollments.length > 0 ? enrollments : []} />
                </div>

                <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
                    <h3 className="text-lg font-bold text-white mb-2">Enrollment Status</h3>
                    <p className="text-sm text-zinc-500 mb-8">Performance breakdown by status.</p>
                    <EnrollmentStatusChart data={status.length > 0 ? status : []} />
                </div>
            </div>

            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
                <h3 className="text-lg font-bold text-white mb-6">Recent Course Performance</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-zinc-800 text-zinc-500 text-sm">
                                <th className="pb-4 font-medium">Course Name</th>
                                <th className="pb-4 font-medium">Completed</th>
                                <th className="pb-4 font-medium">Ongoing</th>
                                <th className="pb-4 font-medium">Dropped</th>
                                <th className="pb-4 font-medium text-right">Success Rate</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800">
                            {status.slice(0, 5).map((course: any, idx: number) => {
                                const total = Number(course.Completed) + Number(course.Ongoing) + Number(course.Dropped);
                                const rate = total > 0 ? (Number(course.Completed) / total * 100).toFixed(1) : 0;
                                return (
                                    <tr key={idx} className="text-zinc-300">
                                        <td className="py-4 font-medium text-white">{course.CourseName}</td>
                                        <td className="py-4">{course.Completed}</td>
                                        <td className="py-4">{course.Ongoing}</td>
                                        <td className="py-4">{course.Dropped}</td>
                                        <td className="py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 text-emerald-500">
                                                {rate}%
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                            {status.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-8 text-center text-zinc-600">No course data found. Please connect to MariaDB.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function ParameterOption({ children, value }: { children: React.ReactNode, value: string }) {
    return <option value={value}>{children}</option>;
}
