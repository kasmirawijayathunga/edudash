import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Users, Database, GraduationCap, BarChart3 } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Instructor Analytics', href: '/instructor-analytics', icon: Users },
        { name: 'Multidimensional Analysis', href: '/multidimensional-analysis', icon: Database },
    ];

    return (
        <div className="w-64 bg-zinc-950 text-white min-h-screen p-6 border-r border-zinc-800">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="p-2 bg-indigo-600 rounded-lg">
                    <GraduationCap className="w-6 h-6" />
                </div>
                <h1 className="text-xl font-bold tracking-tight">EduDash</h1>
            </div>

            <nav className="space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-zinc-900 transition-colors text-zinc-400 hover:text-white group"
                    >
                        <item.icon className="w-5 h-5 group-hover:text-indigo-400 transition-colors" />
                        <span className="font-medium">{item.name}</span>
                    </Link>
                ))}
            </nav>

            {/* <div className="mt-auto pt-10 px-2">
                <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800">
                    <div className="flex items-center gap-2 mb-2 text-zinc-400">
                        <BarChart3 className="w-4 h-4" />
                        <span className="text-xs font-semibold uppercase tracking-wider">Storage</span>
                    </div>
                    <p className="text-sm text-zinc-300">OLAP MariaDB</p>
                    <div className="mt-3 w-full bg-zinc-800 rounded-full h-1.5">
                        <div className="bg-indigo-500 h-1.5 rounded-full w-3/4"></div>
                    </div>
                </div>
            </div> */}
        </div>
    );
};

export default Sidebar;
