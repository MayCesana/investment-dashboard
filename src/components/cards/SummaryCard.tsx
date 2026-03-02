interface SummaryCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  logo?: string;
  color: string;
}

export default function SummaryCard({
  title,
  value,
  subtitle,
  icon: Icon,
  logo,
  color,
}: SummaryCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-start gap-4">
      <div
        className="rounded-lg p-2.5 flex items-center justify-center"
        style={{ backgroundColor: `${color}15` }}
      >
        {logo ? (
          <img src={logo} alt="" className="h-6 w-6 object-contain" />
        ) : Icon ? (
          <Icon className="h-6 w-6" style={{ color }} />
        ) : null}
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-0.5">{value}</p>
        {subtitle && (
          <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
