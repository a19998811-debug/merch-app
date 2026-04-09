'use client';

import { useState, useMemo } from 'react';
import { products, collections, getMargin, getTotalStock } from '@/lib/data';
import { Category, ProductStatus } from '@/lib/types';
import { Search, Filter, Plus, Tag, ChevronDown } from 'lucide-react';

const statusColors: Record<ProductStatus, string> = {
  active: 'bg-emerald-100 text-emerald-700',
  draft: 'bg-stone-100 text-stone-500',
  archived: 'bg-red-100 text-red-500',
};

const categories: (Category | 'All')[] = ['All', 'Women', 'Men', 'Accessories', 'Footwear', 'Kids'];

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<ProductStatus | 'All'>('All');
  const [collectionFilter, setCollectionFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'margin' | 'stock'>('name');
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return products
      .filter((p) => {
        if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.sku.toLowerCase().includes(search.toLowerCase())) return false;
        if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
        if (statusFilter !== 'All' && p.status !== statusFilter) return false;
        if (collectionFilter !== 'All' && p.collectionId !== collectionFilter) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'price') return b.price - a.price;
        if (sortBy === 'margin') return getMargin(b) - getMargin(a);
        if (sortBy === 'stock') return getTotalStock(b) - getTotalStock(a);
        return 0;
      });
  }, [search, categoryFilter, statusFilter, collectionFilter, sortBy]);

  const selected = selectedProduct ? products.find((p) => p.id === selectedProduct) : null;

  return (
    <div className="flex h-full">
      {/* Main content */}
      <div className="flex-1 overflow-auto p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">Products</h1>
            <p className="text-sm text-stone-500 mt-0.5">{products.length} products across {collections.length} collections</p>
          </div>
          <button className="flex items-center gap-2 bg-stone-900 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-stone-700 transition-colors">
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="relative flex-1 min-w-52">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search products or SKU…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-stone-400" />
            <div className="relative">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as Category | 'All')}
                className="appearance-none bg-white border border-stone-200 rounded-lg text-sm text-stone-700 pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-stone-900"
              >
                {categories.map((c) => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ProductStatus | 'All')}
                className="appearance-none bg-white border border-stone-200 rounded-lg text-sm text-stone-700 pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-stone-900"
              >
                <option value="All">All Status</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={collectionFilter}
                onChange={(e) => setCollectionFilter(e.target.value)}
                className="appearance-none bg-white border border-stone-200 rounded-lg text-sm text-stone-700 pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-stone-900"
              >
                <option value="All">All Collections</option>
                {collections.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="appearance-none bg-white border border-stone-200 rounded-lg text-sm text-stone-700 pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-stone-900"
              >
                <option value="name">Sort: Name</option>
                <option value="price">Sort: Price</option>
                <option value="margin">Sort: Margin</option>
                <option value="stock">Sort: Stock</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 mb-5 flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                categoryFilter === c
                  ? 'bg-stone-900 text-white'
                  : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((p) => {
            const margin = getMargin(p);
            const stock = getTotalStock(p);
            const collection = collections.find((c) => c.id === p.collectionId);
            return (
              <button
                key={p.id}
                onClick={() => setSelectedProduct(selectedProduct === p.id ? null : p.id)}
                className={`text-left bg-white rounded-2xl border overflow-hidden hover:shadow-md transition-all ${
                  selectedProduct === p.id ? 'border-stone-900 ring-1 ring-stone-900' : 'border-stone-200'
                }`}
              >
                <div className="aspect-[3/4] bg-stone-100 relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusColors[p.status]}`}>
                      {p.status}
                    </span>
                  </div>
                  {stock === 0 && (
                    <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                      <span className="text-xs font-semibold text-red-500 bg-white px-2 py-1 rounded-lg">Out of Stock</span>
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <p className="text-xs font-semibold text-stone-900 leading-tight truncate">{p.name}</p>
                  <p className="text-[10px] text-stone-400 mt-0.5">{p.sku}</p>
                  {collection && (
                    <p className="text-[10px] text-stone-400 mt-0.5 flex items-center gap-1">
                      <Tag className="w-2.5 h-2.5" /> {collection.name}
                    </p>
                  )}
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-bold text-stone-900">${p.price}</span>
                    <span className="text-[10px] text-emerald-600 font-medium">{margin}% margin</span>
                  </div>
                  <div className="mt-1.5 flex gap-1 flex-wrap">
                    {p.colors.slice(0, 3).map((color) => (
                      <span key={color} className="text-[9px] text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded-full">{color}</span>
                    ))}
                    {p.colors.length > 3 && (
                      <span className="text-[9px] text-stone-400 bg-stone-100 px-1.5 py-0.5 rounded-full">+{p.colors.length - 3}</span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-stone-400">
            <Search className="w-8 h-8 mx-auto mb-3 opacity-40" />
            <p className="text-sm">No products match your filters</p>
          </div>
        )}
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="w-80 flex-shrink-0 border-l border-stone-200 bg-white overflow-auto">
          <div className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-stone-900">Product Details</h2>
              <button onClick={() => setSelectedProduct(null)} className="text-stone-400 hover:text-stone-600 text-xs">Close</button>
            </div>
            <div className="aspect-[3/4] bg-stone-100 rounded-xl overflow-hidden mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selected.imageUrl} alt={selected.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="font-bold text-stone-900">{selected.name}</h3>
            <p className="text-xs text-stone-400 mt-0.5">{selected.sku}</p>
            <p className="text-sm text-stone-600 mt-2 leading-relaxed">{selected.description}</p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-stone-50 rounded-xl p-3">
                <p className="text-[10px] text-stone-400 uppercase tracking-wider">Price</p>
                <p className="text-lg font-bold text-stone-900">${selected.price}</p>
              </div>
              <div className="bg-stone-50 rounded-xl p-3">
                <p className="text-[10px] text-stone-400 uppercase tracking-wider">Margin</p>
                <p className="text-lg font-bold text-emerald-600">{getMargin(selected)}%</p>
              </div>
              <div className="bg-stone-50 rounded-xl p-3">
                <p className="text-[10px] text-stone-400 uppercase tracking-wider">Cost</p>
                <p className="text-lg font-bold text-stone-900">${selected.cost}</p>
              </div>
              <div className="bg-stone-50 rounded-xl p-3">
                <p className="text-[10px] text-stone-400 uppercase tracking-wider">Total Stock</p>
                <p className="text-lg font-bold text-stone-900">{getTotalStock(selected)}</p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-stone-700 mb-2">Sizes</p>
              <div className="flex gap-1.5 flex-wrap">
                {selected.sizes.map((s) => (
                  <span key={s} className="text-xs border border-stone-200 rounded-md px-2 py-1 text-stone-600">{s}</span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-stone-700 mb-2">Colors</p>
              <div className="flex gap-1.5 flex-wrap">
                {selected.colors.map((c) => (
                  <span key={c} className="text-xs bg-stone-100 rounded-full px-2.5 py-1 text-stone-600">{c}</span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-stone-700 mb-2">Tags</p>
              <div className="flex gap-1.5 flex-wrap">
                {selected.tags.map((t) => (
                  <span key={t} className="text-[10px] bg-stone-900 text-white rounded-full px-2 py-0.5">{t}</span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-stone-700 mb-2">Variant Stock</p>
              <div className="space-y-1.5 max-h-48 overflow-auto">
                {selected.variants.map((v) => (
                  <div key={v.sku} className="flex items-center justify-between text-xs">
                    <span className="text-stone-500">{v.size} / {v.color}</span>
                    <span className={`font-medium ${v.stock === 0 ? 'text-red-500' : v.stock <= 5 ? 'text-amber-600' : 'text-stone-700'}`}>
                      {v.stock} units
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              <button className="flex-1 bg-stone-900 text-white text-xs font-semibold py-2 rounded-lg hover:bg-stone-700 transition-colors">
                Edit Product
              </button>
              <button className="flex-1 border border-stone-200 text-stone-700 text-xs font-semibold py-2 rounded-lg hover:bg-stone-50 transition-colors">
                Duplicate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
