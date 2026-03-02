'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export default function DashboardFilters({ currentYear }: { currentYear: string }) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleYearChange = (year: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('year', year);
        router.push(`?${params.toString()}`);
    };

    return (
        <select
            value={currentYear}
            onChange={(e) => handleYearChange(e.target.value)}
            className="bg-zinc-800 border-zinc-700 text-sm rounded-lg px-2 py-1 text-zinc-300 outline-none cursor-pointer hover:bg-zinc-700 transition-colors"
        >
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
        </select>
    );
}
