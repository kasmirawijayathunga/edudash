'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export default function InstructorFilter({ currentInstructor }: { currentInstructor: string }) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleInstructorChange = (id: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (id) {
            params.set('instructorID', id);
        } else {
            params.delete('instructorID');
        }
        router.push(`?${params.toString()}`);
    };

    return (
        <select
            value={currentInstructor}
            onChange={(e) => handleInstructorChange(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 text-sm rounded-lg px-3 py-2 text-zinc-300 outline-none focus:border-indigo-500 transition-colors cursor-pointer"
        >
            <option value="">All Instructors</option>
            <option value="1">Dr. Smith</option>
            <option value="2">Prof. Johnson</option>
            <option value="3">Sarah Designer</option>
            <option value="4">Mark Fullstack</option>
            <option value="5">Data Dave</option>
        </select>
    );
}
