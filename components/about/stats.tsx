import { STATS_DATA } from "@/lib/data/stats-data";

// The stats section that appears *after* the parallax image
export default function Stats() {
    return (<section className="bg-white py-20">
    <div className="container mx-auto max-w-5xl px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS_DATA.map((stat) => (
            <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold text-slate-800">
                    {stat.value}
                    {" "}
                    {stat.suffix}
                </p>
            <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
            </div>
        ))}
        </div>
    </div>
  </section>)
}