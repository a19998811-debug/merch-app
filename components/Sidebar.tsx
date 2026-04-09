'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  Layers,
  Grid3X3,
  Package,
  Settings,
  Sparkles,
} from 'lucide-react';

const nav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/products', label: 'Products', icon: ShoppingBag },
  { href: '/collections', label: 'Collections', icon: Layers },
  { href: '/merchandising', label: 'Merchandising', icon: Grid3X3 },
  { href: '/inventory', label: 'Inventory', icon: Package },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 flex-shrink-0 bg-white border-r border-stone-200 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-stone-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-stone-900 leading-tight">Merch Studio</p>
            <p className="text-[10px] text-stone-400 uppercase tracking-wider">Fashion OS</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-stone-200">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900 transition-colors"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>
        <div className="mt-3 px-3">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-rose-400 to-orange-400 flex items-center justify-center text-xs font-semibold text-white">
              AK
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-stone-900 truncate">Aria Kim</p>
              <p className="text-[10px] text-stone-400 truncate">Head Merchandiser</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
