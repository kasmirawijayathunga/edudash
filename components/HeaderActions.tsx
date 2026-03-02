'use client';

import { useRouter } from 'next/navigation';
import { Printer, RotateCcw } from 'lucide-react';

export default function HeaderActions() {
    const router = useRouter();

    const handlePrint = () => {
        window.print();
    };

    const handleRefresh = () => {
        router.refresh();
    };

    return (
        <div className="flex gap-3">
            <button
                onClick={handlePrint}
                className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors text-zinc-300 flex items-center gap-2"
            >
                <Printer className="w-4 h-4" />
                Export PDF
            </button>
            <button
                onClick={handleRefresh}
                className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-500 transition-colors text-white shadow-lg shadow-indigo-500/20 flex items-center gap-2"
            >
                <RotateCcw className="w-4 h-4" />
                Refresh Data
            </button>
        </div>
    );
}
