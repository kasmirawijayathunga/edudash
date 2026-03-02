import { Database, Filter, Search } from "lucide-react";
import CubeFilters from "@/components/CubeFilters";

async function getCubeData(studentName?: string, courseName?: string, year?: string) {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    try {
        const queryParams = new URLSearchParams();
        if (studentName) queryParams.set('studentName', studentName);
        if (courseName) queryParams.set('courseName', courseName);
        if (year) queryParams.set('year', year);
        const queryStr = queryParams.toString() ? `?${queryParams.toString()}` : '';

        const res = await fetch(`${baseUrl}/api/analytics/cube-analysis${queryStr}`, { cache: 'no-store' });
        return res.json();
    } catch (error) {
        return [];
    }
}

export default async function MultidimensionalAnalysisPage(props: { searchParams: Promise<{ studentName?: string, courseName?: string, year?: string }> }) {
    const searchParams = await props.searchParams;
    const studentName = searchParams.studentName || '';
    const courseName = searchParams.courseName || '';
    const year = searchParams.year || '';

    const data = await getCubeData(studentName, courseName, year);

    return (
        <div className="space-y-8">
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white mb-2">Multidimensional Analysis</h2>
                    <p className="text-zinc-500">Student × Course × Time cube simulation using grouped data sets.</p>
                </div>
                <div className="flex gap-2">
                    <CubeFilters
                        initialStudent={studentName}
                        initialCourse={courseName}
                        initialYear={year}
                    />
                </div>
            </div>

            <div className="p-1 bg-zinc-800 border border-zinc-700/50 rounded-2xl overflow-hidden">
                <div className="bg-zinc-900 rounded-[14px] overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-zinc-800/30 text-zinc-400 text-xs uppercase tracking-wider">
                                <th className="px-6 py-4 font-semibold">Student Name</th>
                                <th className="px-6 py-4 font-semibold">Course Name</th>
                                <th className="px-6 py-4 font-semibold">Year</th>
                                <th className="px-6 py-4 font-semibold text-right">Enrollments</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800">
                            {data.map((row: any, idx: number) => {
                                const isGrandTotal = row.Year === null;
                                const isYearSubtotal = row.CourseName === null && row.Year !== null;
                                const isCourseSubtotal = row.FullName === null && row.CourseName !== null;

                                return (
                                    <tr key={idx} className={`group transition-colors ${isGrandTotal ? 'bg-indigo-900/20 font-bold' :
                                        isYearSubtotal || isCourseSubtotal ? 'bg-zinc-800/30 font-semibold italic' :
                                            'hover:bg-zinc-800/20'
                                        }`}>
                                        <td className="px-6 py-4">
                                            {row.FullName ? (
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 text-xs font-bold">
                                                        {row.FullName.charAt(0)}
                                                    </div>
                                                    <span className="text-zinc-200 group-hover:text-white transition-colors">{row.FullName}</span>
                                                </div>
                                            ) : (
                                                <span className="text-indigo-400">
                                                    {isGrandTotal ? 'GRAND TOTAL' : isYearSubtotal ? 'YEAR SUMMARY' : 'COURSE SUMMARY'}
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-zinc-400">
                                            {row.CourseName || (isGrandTotal || isYearSubtotal ? '-' : 'All Courses')}
                                        </td>
                                        <td className="px-6 py-4">
                                            {row.Year ? (
                                                <span className="px-2 py-1 bg-zinc-800 rounded-md border border-zinc-700 text-zinc-300 text-xs">
                                                    {row.Year}
                                                </span>
                                            ) : '-'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className={`font-mono font-bold ${isGrandTotal ? 'text-white text-lg' : 'text-indigo-400'}`}>
                                                {row.EnrollmentCount}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                            {data.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-20 text-center">
                                        <div className="flex flex-col items-center gap-3">
                                            <Database className="w-12 h-12 text-zinc-700" />
                                            <p className="text-zinc-500 font-medium">No cube data records found.</p>
                                            <p className="text-xs text-zinc-600 max-w-xs mx-auto">
                                                This view requires data from the Cube OLAP query. Please ensure your database is seeded.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
