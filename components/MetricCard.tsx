export default function MetricCard({ title, value, change, trend, icon: Icon }: {
    title: string;
    value: string;
    change?: string;
    trend?: 'up' | 'down';
    icon: any;
}) {
    return (
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col gap-4">
            <div className="flex items-start justify-between">
                <div className="p-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-zinc-400">
                    <Icon className="w-5 h-5" />
                </div>
                {change && (
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${trend === 'up' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                        }`}>
                        {change}
                    </span>
                )}
            </div>
            <div>
                <p className="text-sm font-medium text-zinc-400">{title}</p>
                <h3 className="text-2xl font-bold mt-1 text-white">{value}</h3>
            </div>
        </div>
    );
}
