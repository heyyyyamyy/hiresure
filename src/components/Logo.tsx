interface LogoProps {
  variant?: 'light' | 'dark';
}

export default function Logo({ variant = 'light' }: LogoProps) {
  const hireColor = variant === 'dark'
    ? 'text-white'
    : 'text-slate-900';

  const agencyColor = variant === 'dark'
    ? 'text-slate-400'
    : 'text-slate-500';

  return (
    <span className="flex items-center gap-1.5">
      <img
        src="/logo.png"
        alt=""
        className="h-12 w-auto object-cover"
      />
      <span className="flex items-baseline gap-0 leading-none">
        <span className={`text-xl font-bold tracking-tight ${hireColor}`}>
          Hire<span className="text-blue-600">Sure</span>
        </span>
        <span className={`text-xs font-medium ${agencyColor}`}>.agency</span>
      </span>
    </span>
  );
}
