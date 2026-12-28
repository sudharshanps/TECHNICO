import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  FileDown,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  MessageSquareText,
  Package,
  Sliders,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export type AdminTab =
  | 'overview'
  | 'products'
  | 'categories'
  | 'enquiries'
  | 'logs'
  | 'catalogues'
  | 'homepage';

const ITEMS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'categories', label: 'Categories', icon: FolderKanban },
  { id: 'enquiries', label: 'Enquiries', icon: MessageSquareText },
  { id: 'logs', label: 'Activity Logs', icon: Activity },
  { id: 'catalogues', label: 'Catalogues', icon: FileDown },
  { id: 'homepage', label: 'Homepage Content', icon: Sliders },
];

export function AdminSidebar({
  activeTab,
  onSelectTab,
  onSignOut,
  newEnquiriesCount,
}: {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  onSignOut: () => void;
  newEnquiriesCount: number;
}) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-white/10 bg-[#071A31] text-white lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 lg:block">
        <div className="inline-flex rounded bg-white px-2.5 py-2 shadow-sm">
          <img
            src={SITE_CONFIG.logoPath}
            alt="TECHNICO LABORATORY PRODUCTS"
            className="h-4 w-auto max-w-[175px] object-contain"
          />
        </div>
        <p className="mt-2.5 hidden text-[11px] font-bold uppercase tracking-[0.16em] text-[#93C5FD] lg:block">
          Admin Dashboard
        </p>
      </div>

      <nav className="flex gap-1 overflow-x-auto p-3 lg:flex-1 lg:flex-col lg:space-y-1">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex shrink-0 items-center justify-between rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors ${
                active ? 'text-white' : 'text-white/75 hover:bg-white/10 hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="admin-active-tab"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-[#1D63B8]"
                />
              )}
              <span className="relative z-10 flex items-center gap-2.5">
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </span>
              {item.id === 'enquiries' && newEnquiriesCount > 0 && (
                <span className="relative z-10 ml-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#0B2545]">
                  {newEnquiriesCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-2 border-t border-white/10 p-3 lg:flex-col lg:items-stretch">
        <Link
          to="/"
          className="flex items-center justify-center gap-2 rounded-md border border-white/15 px-3 py-2 text-xs font-semibold text-white/85 transition-colors hover:bg-white/10 lg:justify-start"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Website
        </Link>
        <button
          type="button"
          onClick={onSignOut}
          className="flex items-center justify-center gap-2 rounded-md bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 transition-colors hover:bg-red-500/20 hover:text-red-200 lg:justify-start"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
