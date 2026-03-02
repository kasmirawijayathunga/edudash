"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const COLORS = ["#10b981", "#6366f1", "#f43f5e"];

export default function EnrollmentStatusChart({ data }: { data: any[] }) {
    // Aggregate data for the pie chart across all courses
    const aggregatedData = [
        { name: "Completed", value: data.reduce((acc, curr) => acc + (Number(curr.Completed) || 0), 0) },
        { name: "Ongoing", value: data.reduce((acc, curr) => acc + (Number(curr.Ongoing) || 0), 0) },
        { name: "Dropped", value: data.reduce((acc, curr) => acc + (Number(curr.Dropped) || 0), 0) },
    ];

    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={aggregatedData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {aggregatedData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#09090b',
                            borderColor: '#27272a',
                            borderRadius: '12px',
                            color: '#fff'
                        }}
                    />
                    <Legend
                        verticalAlign="bottom"
                        height={36}
                        formatter={(value) => <span className="text-zinc-400 text-sm">{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
