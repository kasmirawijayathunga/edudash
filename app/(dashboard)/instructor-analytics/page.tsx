import { Users, DollarSign, Award, ArrowUpRight } from "lucide-react";
import InstructorFilter from "@/components/InstructorFilter";
import DateRangeFilter from "@/components/DateRangeFilter";

async function getInstructorData(instructorID?: string, startDate?: string, endDate?: string) {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    try {
        const queryParams = new URLSearchParams();
        if (instructorID) queryParams.set('instructorID', instructorID);
        if (startDate) queryParams.set('startDate', startDate);
        if (endDate) queryParams.set('endDate', endDate);
        const queryStr = queryParams.toString() ? `?${queryParams.toString()}` : '';

        const res = await fetch(`${baseUrl}/api/analytics/instructor-revenue${queryStr}`, { cache: 'no-store' });
        return res.json();
    } catch (error) {
        return [];
    }
}

export default async function InstructorAnalyticsPage(props: { searchParams: Promise<{ instructorID?: string, startDate?: string, endDate?: string }> }) {
    const searchParams = await props.searchParams;
    const instructorID = searchParams.instructorID || '';
    const startDate = searchParams.startDate || '';
    const endDate = searchParams.endDate || '';

    const data = await getInstructorData(instructorID, startDate, endDate);
    const rollupTotal = data.find((item: any) => item.InstructorName === null);
    const instructorData = data
        .filter((item: any) => item.InstructorName !== null)
        .sort((a: any, b: any) => Number(b.TotalRevenue) - Number(a.TotalRevenue));

    return (
        <div className="space-y-8">
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white mb-2">Instructor Revenue Analysis</h2>
                    <p className="text-zinc-500">Aggregation of revenue per instructor with ROLLUP summary.</p>
                </div>
                <div className="flex gap-3">
                    <DateRangeFilter initialStartDate={startDate} initialEndDate={endDate} />
                    <InstructorFilter currentInstructor={instructorID} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-8 bg-zinc-900 border border-zinc-800 rounded-3xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8">
                        <DollarSign className="w-24 h-24 text-indigo-500/10 group-hover:text-indigo-500/20 transition-colors" />
                    </div>
                    <div className="relative z-10">
                        <p className="text-zinc-400 font-medium mb-1">Total Platform Revenue</p>
                        <h3 className="text-5xl font-black text-white tracking-tighter">
                            ${Number(rollupTotal?.TotalRevenue || 0).toLocaleString()}
                        </h3>
                        <div className="mt-8 flex gap-4">
                            <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400 text-sm font-semibold flex items-center gap-2">
                                <ArrowUpRight className="w-4 h-4" />
                                Real-time platform data
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-3xl flex flex-col justify-center">
                    <p className="text-zinc-400 font-medium mb-1">Top Instructor</p>
                    <h3 className="text-3xl font-bold text-white mb-4">
                        {instructorData.length > 0 ? instructorData[0].InstructorName : "N/A"}
                    </h3>
                    <div className="flex items-center gap-2 text-indigo-500 font-semibold">
                        <Award className="w-5 h-5" />
                        Most Revenue Generated
                    </div>
                </div>
            </div>

            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
                <h3 className="text-lg font-bold text-white mb-6">Revenue breakdown by Instructor</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {instructorData.map((instructor: any, idx: number) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-zinc-800/50 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400">
                                    <span className="text-xs font-bold">{instructor.InstructorName.substring(0, 2).toUpperCase()}</span>
                                </div>
                                <div>
                                    <p className="font-semibold text-white">{instructor.InstructorName}</p>
                                    <p className="text-xs text-zinc-500">Creator</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-white">${Number(instructor.TotalRevenue).toLocaleString()}</p>
                                <div className="w-24 bg-zinc-800 rounded-full h-1 mt-2">
                                    <div
                                        className="bg-indigo-500 h-1 rounded-full"
                                        style={{ width: `${(Number(instructor.TotalRevenue) / (Number(rollupTotal?.TotalRevenue) || 1) * 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {instructorData.length === 0 && (
                        <div className="col-span-2 py-12 text-center text-zinc-600 border border-dashed border-zinc-800 rounded-xl">
                            No instructor data available.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
