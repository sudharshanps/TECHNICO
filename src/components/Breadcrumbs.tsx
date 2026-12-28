import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items, light = false }: { items: BreadcrumbItem[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium">
      <Link
        to="/"
        className={`inline-flex items-center gap-1 transition-colors ${
          light ? 'text-white/75 hover:text-white' : 'text-[#52657A] hover:text-[#0B2545]'
        }`}
      >
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            <ChevronRight className={`h-3.5 w-3.5 ${light ? 'text-white/40' : 'text-[#9CB0C9]'}`} />
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className={`transition-colors ${
                  light ? 'text-white/75 hover:text-white' : 'text-[#52657A] hover:text-[#0B2545]'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={light ? 'font-semibold text-[#93C5FD]' : 'font-semibold text-[#0B2545]'}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
