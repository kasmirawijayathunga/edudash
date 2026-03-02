'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Calendar } from 'lucide-react';

export default function DateRangeFilter({
    initialStartDate,
    initialEndDate
}: {
    initialStartDate: string;
    initialEndDate: string;
}) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleDateChange = (key: 'startDate' | 'endDate', value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.push(`?${params.toString()}`);
    };

    return (
        <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2">
            <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-zinc-500" />
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">From</span>
                <input
                    type="date"
                    value={initialStartDate}
                    onChange={(e) => handleDateChange('startDate', e.target.value)}
                    className="bg-zinc-800 border-zinc-700 text-sm rounded-lg px-2 py-1 text-zinc-300 outline-none focus:border-indigo-500 transition-colors cursor-pointer"
                />
            </div>
            <div className="w-px h-4 bg-zinc-800" />
            <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">To</span>
                <input
                    type="date"
                    value={initialEndDate}
                    onChange={(e) => handleDateChange('endDate', e.target.value)}
                    className="bg-zinc-800 border-zinc-700 text-sm rounded-lg px-2 py-1 text-zinc-300 outline-none focus:border-indigo-500 transition-colors cursor-pointer"
                />
            </div>
        </div>
    );
}
