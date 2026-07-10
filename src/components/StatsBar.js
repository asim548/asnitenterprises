const stats = [
  { value: '34+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Delivered' },
  { value: '8', label: 'DISCO Clients' },
  { value: '3', label: 'International Partners' },
];

export default function StatsBar() {
  return (
    <section className="bg-navy-700 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl sm:text-4xl font-bold text-gold-500 mb-1">{stat.value}</div>
              <div className="text-sm sm:text-base text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 mt-6">
          International Partners: ADB, World Bank, USAID
        </p>
      </div>
    </section>
  );
}
