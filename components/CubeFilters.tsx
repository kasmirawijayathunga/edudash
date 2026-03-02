'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Search, Filter, X } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';

export default function CubeFilters({
    initialStudent,
    initialCourse,
    initialYear
}: {
    initialStudent: string,
    initialCourse: string,
    initialYear: string
}) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [searchTerm, setSearchTerm] = useState(initialStudent);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchTerm !== initialStudent) {
                updateParams('studentName', searchTerm);
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm, initialStudent]);

    const updateParams = useCallback((key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.push(`?${params.toString()}`);
    }, [router, searchParams]);

    const clearFilters = () => {
        setSearchTerm('');
        router.push('?');
        setIsFilterOpen(false);
    };

    return (
        <div className="flex gap-2 items-center">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search student..."
                    className="bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm text-zinc-300 outline-none focus:border-indigo-500 transition-colors w-64"
                />
                {searchTerm && (
                    <button
                        onClick={() => setSearchTerm('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                    >
                        <X className="w-3 h-3" />
                    </button>
                )}
            </div>

            <div className="relative">
                <button
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className={`p-2 border rounded-lg transition-colors ${isFilterOpen || initialCourse || initialYear ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-400' : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'}`}
                >
                    <Filter className="w-5 h-5" />
                </button>

                {isFilterOpen && (
                    <div className="absolute right-0 mt-2 w-64 p-4 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-2">Year</label>
                                <select
                                    value={initialYear}
                                    onChange={(e) => updateParams('year', e.target.value)}
                                    className="w-full bg-zinc-800 border-zinc-700 text-sm rounded-lg px-3 py-2 text-zinc-300 outline-none"
                                >
                                    <option value="">All Years</option>
                                    <option value="2025">2025</option>
                                    <option value="2024">2024</option>
                                </select>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-2">Course</label>
                                <select
                                    value={initialCourse}
                                    onChange={(e) => updateParams('courseName', e.target.value)}
                                    className="w-full bg-zinc-800 border-zinc-700 text-sm rounded-lg px-3 py-2 text-zinc-300 outline-none"
                                >
                                    <option value="">All Courses</option>
                                    <option value="React Mastery">React Mastery</option>
                                    <option value="Python for Data Science">Python for Data Science</option>
                                    <option value="Advanced CSS Techniques">Advanced CSS Techniques</option>
                                    <option value="SQL for Analysis">SQL for Analysis</option>
                                    <option value="UI/UX Fundamentals">UI/UX Fundamentals</option>
                                </select>
                            </div>

                            <button
                                onClick={clearFilters}
                                className="w-full py-2 text-xs text-zinc-500 hover:text-white transition-colors border-t border-zinc-800 mt-2 pt-2"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
