import { collections, products, salesData, getLowStockProducts, getOutOfStockProducts, getTotalStock } from '@/lib/data';
import Link from 'next/link';
import { TrendingUp, TrendingDown, Package, Layers, ShoppingBag, AlertTriangle, ArrowRight } from 'lucide-react';

function StatCard({
  label,
  value,
  sub,
  trend,
  trendUp,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  sub?: string;
  trend?: string;
  trendUp?: boolean;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-stone-500 uppercase tracking-wider">{label}</p>
          <p className="mt-2 text-3xl font-bold text-stone-900">{value}</p>
          {sub && <p className="mt-0.5 text-sm text-stone-400">{sub}</p>}
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      {trend && (
        <div className={`mt-4 flex items-center gap-1 text-sm font-medium ${trendUp ? 'text-emerald-600' : 'text-red-500'}`}>
          {trendUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          {trend} <span className="text-stone-400 font-normal ml-1">vs last period</span>
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const activeCollections = collections.filter((c) => c.status === 'active');
  const totalRevenue = collections.reduce((sum, c) => sum + c.revenue, 0);
  const lowStock = getLowStockProducts();
  const outOfStock = getOutOfStockProducts();
  const totalProducts = products.filter((p) => p.status === 'active').length;

  const maxRevenue = Math.max(...salesData.map((d) => d.revenue));

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-stone-900">Dashboard</h1>
        <p className="text-sm text-stone-500 mt-1">Welcome back, Aria. Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Revenue"
          value={`$${(totalRevenue / 1000).toFixed(0)}K`}
          sub="This season"
          trend="+18.2%"
          trendUp
          icon={TrendingUp}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="Active Products"
          value={String(totalProducts)}
          sub={`${products.length} total`}
          trend="+3 this week"
          trendUp
          icon={ShoppingBag}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Collections"
          value={String(activeCollections.length)}
          sub={`${collections.length} total`}
          icon={Layers}
          color="bg-violet-50 text-violet-600"
        />
        <StatCard
          label="Stock Alerts"
          value={String(lowStock.length + outOfStock.length)}
          sub={`${outOfStock.length} out of stock`}
          trend={outOfStock.length > 0 ? `${outOfStock.length} critical` : undefined}
          trendUp={false}
          icon={AlertTriangle}
          color="bg-amber-50 text-amber-600"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-stone-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold text-stone-900">Revenue — Last 7 Months</h2>
            <span className="text-xs text-stone-400">Units sold tracked</span>
          </div>
          <div className="flex items-end gap-3 h-44">
            {salesData.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-[10px] text-stone-400">${(d.revenue / 1000).toFixed(0)}K</span>
                <div className="w-full flex items-end justify-center" style={{ height: '120px' }}>
                  <div
                    className="w-full rounded-t-md bg-stone-900 transition-all"
                    style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-stone-500">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Active Collections */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-stone-900">Active Collections</h2>
            <Link href="/collections" className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {activeCollections.map((c) => {
              const pct = c.budget > 0 ? Math.round((c.revenue / c.budget) * 100) : 0;
              return (
                <div key={c.id} className="p-3 rounded-xl bg-stone-50 hover:bg-stone-100 transition-colors">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-xs font-semibold text-stone-800">{c.name}</p>
                    <span className="text-[10px] text-stone-400">{c.season} {c.year}</span>
                  </div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] text-stone-500">${(c.revenue / 1000).toFixed(0)}K of ${(c.budget / 1000).toFixed(0)}K</span>
                    <span className="text-[11px] font-medium text-stone-700">{pct}%</span>
                  </div>
                  <div className="h-1.5 bg-stone-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-stone-800 rounded-full"
                      style={{ width: `${Math.min(pct, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
        {/* Top Products */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-stone-900">Top Products by Margin</h2>
            <Link href="/products" className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {products
              .filter((p) => p.status === 'active')
              .sort((a, b) => (b.price - b.cost) / b.price - (a.price - a.cost) / a.price)
              .slice(0, 5)
              .map((p) => {
                const margin = Math.round(((p.price - p.cost) / p.price) * 100);
                const stock = getTotalStock(p);
                return (
                  <div key={p.id} className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-lg bg-stone-100 overflow-hidden flex-shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-stone-800 truncate">{p.name}</p>
                      <p className="text-[10px] text-stone-400">{p.sku} · {stock} in stock</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-stone-900">${p.price}</p>
                      <p className="text-[10px] text-emerald-600 font-medium">{margin}% margin</p>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Stock Alerts */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-stone-900">Stock Alerts</h2>
            <Link href="/inventory" className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-1">
              Manage <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          {outOfStock.length === 0 && lowStock.length === 0 ? (
            <div className="flex items-center justify-center h-24 text-sm text-stone-400">
              All products are well stocked
            </div>
          ) : (
            <div className="space-y-2">
              {outOfStock.map((p) => (
                <div key={p.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-red-50">
                  <Package className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-stone-800 truncate">{p.name}</p>
                    <p className="text-[10px] text-red-500">Out of stock</p>
                  </div>
                  <span className="text-[10px] font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">0</span>
                </div>
              ))}
              {lowStock.map((p) => {
                const minStock = Math.min(...p.variants.filter(v => v.stock > 0).map(v => v.stock));
                return (
                  <div key={p.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-amber-50">
                    <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-stone-800 truncate">{p.name}</p>
                      <p className="text-[10px] text-amber-600">Low stock on some variants</p>
                    </div>
                    <span className="text-[10px] font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">{minStock} left</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
