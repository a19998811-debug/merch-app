'use client';

import { useState } from 'react';
import { collections, products, getProductsByCollection } from '@/lib/data';
import { Collection, CollectionStatus } from '@/lib/types';
import { Plus, Calendar, Package, TrendingUp, ChevronRight } from 'lucide-react';

const statusColors: Record<CollectionStatus, string> = {
  active: 'bg-emerald-100 text-emerald-700',
  planning: 'bg-blue-100 text-blue-700',
  archived: 'bg-stone-100 text-stone-500',
};

const seasonColors: Record<string, string> = {
  'Spring/Summer': 'bg-amber-50 text-amber-700 border-amber-200',
  'Fall/Winter': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Resort': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Pre-Fall': 'bg-rose-50 text-rose-700 border-rose-200',
};

function CollectionCard({ c, onClick, selected }: { c: Collection; onClick: () => void; selected: boolean }) {
  const cProducts = getProductsByCollection(c.id);
  const pct = c.budget > 0 ? Math.min(Math.round((c.revenue / c.budget) * 100), 100) : 0;
  const margin = cProducts.length > 0
    ? Math.round(cProducts.reduce((sum, p) => sum + ((p.price - p.cost) / p.price) * 100, 0) / cProducts.length)
    : 0;

  return (
    <button
      onClick={onClick}
      className={`text-left bg-white rounded-2xl border overflow-hidden hover:shadow-md transition-all w-full ${
        selected ? 'border-stone-900 ring-1 ring-stone-900' : 'border-stone-200'
      }`}
    >
      {/* Hero */}
      <div className="h-40 relative overflow-hidden bg-stone-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.heroImage} alt={c.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4">
          <div className="flex items-end justify-between">
            <div>
              <h3 className="text-base font-bold text-white leading-tight">{c.name}</h3>
              <p className="text-xs text-white/70">{c.season} {c.year}</p>
            </div>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusColors[c.status]}`}>
              {c.status}
            </span>
          </div>
        </div>
        <div className="absolute top-3 right-3">
          <span className={`text-[10px] font-medium border px-2 py-0.5 rounded-full ${seasonColors[c.season] || 'bg-stone-50 text-stone-600 border-stone-200'}`}>
            {c.season}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">{c.description}</p>

        {/* Revenue progress */}
        {c.revenue > 0 && (
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-stone-400">Revenue target</span>
              <span className="text-[10px] font-semibold text-stone-700">{pct}%</span>
            </div>
            <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
              <div className="h-full bg-stone-900 rounded-full" style={{ width: `${pct}%` }} />
            </div>
          </div>
        )}

        <div className="mt-3 grid grid-cols-3 gap-3">
          <div className="text-center">
            <p className="text-xs font-bold text-stone-900">{cProducts.length}</p>
            <p className="text-[9px] text-stone-400 uppercase tracking-wider">Products</p>
          </div>
          <div className="text-center border-x border-stone-100">
            <p className="text-xs font-bold text-stone-900">${(c.budget / 1000).toFixed(0)}K</p>
            <p className="text-[9px] text-stone-400 uppercase tracking-wider">Budget</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-bold text-emerald-600">{margin}%</p>
            <p className="text-[9px] text-stone-400 uppercase tracking-wider">Avg Margin</p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1 text-[10px] text-stone-400">
          <Calendar className="w-3 h-3" />
          Launch: {new Date(c.launchDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
      </div>
    </button>
  );
}

export default function CollectionsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<CollectionStatus | 'All'>('All');

  const filtered = collections.filter((c) => statusFilter === 'All' || c.status === statusFilter);
  const selected = selectedId ? collections.find((c) => c.id === selectedId) : null;
  const selectedProducts = selected ? getProductsByCollection(selected.id) : [];

  return (
    <div className="flex h-full">
      <div className="flex-1 overflow-auto p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">Collections</h1>
            <p className="text-sm text-stone-500 mt-0.5">{collections.length} collections · {products.length} products total</p>
          </div>
          <button className="flex items-center gap-2 bg-stone-900 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-stone-700 transition-colors">
            <Plus className="w-4 h-4" />
            New Collection
          </button>
        </div>

        {/* Status filters */}
        <div className="flex gap-2 mb-6">
          {(['All', 'active', 'planning', 'archived'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
                statusFilter === s ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400'
              }`}
            >
              {s === 'All' ? 'All' : s}
              <span className="ml-1.5 opacity-60">
                {s === 'All' ? collections.length : collections.filter((c) => c.status === s).length}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((c) => (
            <CollectionCard
              key={c.id}
              c={c}
              selected={selectedId === c.id}
              onClick={() => setSelectedId(selectedId === c.id ? null : c.id)}
            />
          ))}
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="w-80 flex-shrink-0 border-l border-stone-200 bg-white overflow-auto">
          <div className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-stone-900">Collection Details</h2>
              <button onClick={() => setSelectedId(null)} className="text-stone-400 hover:text-stone-600 text-xs">Close</button>
            </div>

            <div className="h-36 rounded-xl overflow-hidden mb-4 bg-stone-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selected.heroImage} alt={selected.name} className="w-full h-full object-cover" />
            </div>

            <div className="flex items-center justify-between mb-1">
              <h3 className="font-bold text-stone-900">{selected.name}</h3>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusColors[selected.status]}`}>
                {selected.status}
              </span>
            </div>
            <p className="text-xs text-stone-500">{selected.season} {selected.year}</p>
            <p className="text-sm text-stone-600 mt-2 leading-relaxed">{selected.description}</p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-stone-50 rounded-xl p-3">
                <p className="text-[10px] text-stone-400 uppercase tracking-wider flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> Revenue
                </p>
                <p className="text-base font-bold text-stone-900 mt-1">${(selected.revenue / 1000).toFixed(0)}K</p>
              </div>
              <div className="bg-stone-50 rounded-xl p-3">
                <p className="text-[10px] text-stone-400 uppercase tracking-wider flex items-center gap-1">
                  <Package className="w-3 h-3" /> Budget
                </p>
                <p className="text-base font-bold text-stone-900 mt-1">${(selected.budget / 1000).toFixed(0)}K</p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-stone-700">Products ({selectedProducts.length})</p>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </div>
              <div className="space-y-2 max-h-60 overflow-auto">
                {selectedProducts.map((p) => (
                  <div key={p.id} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-stone-100 overflow-hidden flex-shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-stone-800 truncate">{p.name}</p>
                      <p className="text-[10px] text-stone-400">${p.price}</p>
                    </div>
                    <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${
                      p.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-100 text-stone-500'
                    }`}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              <button className="flex-1 bg-stone-900 text-white text-xs font-semibold py-2 rounded-lg hover:bg-stone-700 transition-colors">
                Edit Collection
              </button>
              <button className="flex-1 border border-stone-200 text-stone-700 text-xs font-semibold py-2 rounded-lg hover:bg-stone-50 transition-colors">
                Archive
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
