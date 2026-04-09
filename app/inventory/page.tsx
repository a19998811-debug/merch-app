'use client';

import { useState, useMemo } from 'react';
import { products, collections, getTotalStock, getLowStockProducts, getOutOfStockProducts } from '@/lib/data';
import { Product } from '@/lib/types';
import { Search, AlertTriangle, Package, CheckCircle2, ChevronDown, ChevronRight, TrendingDown } from 'lucide-react';

function StockBar({ stock, max }: { stock: number; max: number }) {
  const pct = max > 0 ? (stock / max) * 100 : 0;
  const color = stock === 0 ? 'bg-red-400' : stock <= 5 ? 'bg-amber-400' : stock <= 15 ? 'bg-yellow-300' : 'bg-emerald-400';
  return (
    <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden w-full">
      <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${Math.min(pct, 100)}%` }} />
    </div>
  );
}

function VariantRow({ variant, maxStock }: { variant: { size: string; color: string; stock: number; sku: string }; maxStock: number }) {
  return (
    <tr className="hover:bg-stone-50">
      <td className="pl-10 py-2 text-xs text-stone-500">{variant.sku}</td>
      <td className="py-2 text-xs text-stone-600">{variant.size}</td>
      <td className="py-2 text-xs text-stone-600">{variant.color}</td>
      <td className="py-2">
        <div className="flex items-center gap-2 w-32">
          <StockBar stock={variant.stock} max={maxStock} />
          <span className={`text-xs font-medium w-8 text-right flex-shrink-0 ${
            variant.stock === 0 ? 'text-red-500' : variant.stock <= 5 ? 'text-amber-600' : 'text-stone-700'
          }`}>{variant.stock}</span>
        </div>
      </td>
      <td className="py-2 pr-4">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
          variant.stock === 0 ? 'bg-red-100 text-red-600' :
          variant.stock <= 5 ? 'bg-amber-100 text-amber-700' :
          variant.stock <= 15 ? 'bg-yellow-100 text-yellow-700' :
          'bg-emerald-100 text-emerald-700'
        }`}>
          {variant.stock === 0 ? 'Out of stock' : variant.stock <= 5 ? 'Critical' : variant.stock <= 15 ? 'Low' : 'In stock'}
        </span>
      </td>
    </tr>
  );
}

function ProductRow({ product }: { product: Product }) {
  const [expanded, setExpanded] = useState(false);
  const total = getTotalStock(product);
  const collection = collections.find((c) => c.id === product.collectionId);
  const maxVariantStock = Math.max(...product.variants.map((v) => v.stock), 1);
  const lowVariants = product.variants.filter((v) => v.stock > 0 && v.stock <= 5).length;
  const outVariants = product.variants.filter((v) => v.stock === 0).length;

  return (
    <>
      <tr
        className="hover:bg-stone-50 cursor-pointer"
        onClick={() => setExpanded((e) => !e)}
      >
        <td className="py-3 pl-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-semibold text-stone-900">{product.name}</p>
              <p className="text-xs text-stone-400">{product.sku}</p>
            </div>
          </div>
        </td>
        <td className="py-3 text-xs text-stone-500">{collection?.name ?? '—'}</td>
        <td className="py-3 text-xs text-stone-500">{product.category}</td>
        <td className="py-3">
          <div className="flex items-center gap-2">
            <div className="w-20">
              <StockBar stock={total} max={200} />
            </div>
            <span className={`text-sm font-bold ${total === 0 ? 'text-red-500' : 'text-stone-800'}`}>{total}</span>
          </div>
        </td>
        <td className="py-3 text-xs text-stone-500">{product.variants.length}</td>
        <td className="py-3">
          <div className="flex items-center gap-1.5">
            {outVariants > 0 && (
              <span className="text-[10px] font-semibold bg-red-100 text-red-600 px-2 py-0.5 rounded-full">{outVariants} OOS</span>
            )}
            {lowVariants > 0 && (
              <span className="text-[10px] font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">{lowVariants} low</span>
            )}
            {outVariants === 0 && lowVariants === 0 && (
              <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">Healthy</span>
            )}
          </div>
        </td>
        <td className="py-3 pr-4 text-stone-400">
          {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </td>
      </tr>

      {expanded && (
        <tr>
          <td colSpan={7} className="bg-stone-50 border-y border-stone-200">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="pl-10 py-1.5 text-left text-[10px] font-semibold text-stone-400 uppercase tracking-wider">SKU</th>
                  <th className="py-1.5 text-left text-[10px] font-semibold text-stone-400 uppercase tracking-wider">Size</th>
                  <th className="py-1.5 text-left text-[10px] font-semibold text-stone-400 uppercase tracking-wider">Color</th>
                  <th className="py-1.5 text-left text-[10px] font-semibold text-stone-400 uppercase tracking-wider">Stock</th>
                  <th className="py-1.5 pr-4 text-left text-[10px] font-semibold text-stone-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {product.variants.map((v) => (
                  <VariantRow key={v.sku} variant={v} maxStock={maxVariantStock} />
                ))}
              </tbody>
            </table>
          </td>
        </tr>
      )}
    </>
  );
}

export default function InventoryPage() {
  const [search, setSearch] = useState('');
  const [collectionFilter, setCollectionFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState<'All' | 'low' | 'out' | 'healthy'>('All');

  const lowStockProducts = getLowStockProducts();
  const outOfStockProducts = getOutOfStockProducts();

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.sku.toLowerCase().includes(search.toLowerCase())) return false;
      if (collectionFilter !== 'All' && p.collectionId !== collectionFilter) return false;
      if (stockFilter === 'out' && !outOfStockProducts.find((x) => x.id === p.id)) return false;
      if (stockFilter === 'low' && !lowStockProducts.find((x) => x.id === p.id)) return false;
      if (stockFilter === 'healthy' && (outOfStockProducts.find((x) => x.id === p.id) || lowStockProducts.find((x) => x.id === p.id))) return false;
      return true;
    });
  }, [search, collectionFilter, stockFilter, lowStockProducts, outOfStockProducts]);

  const totalUnits = products.reduce((sum, p) => sum + getTotalStock(p), 0);

  return (
    <div className="p-8 min-h-full">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-stone-900">Inventory</h1>
        <p className="text-sm text-stone-500 mt-0.5">{products.length} products · {totalUnits} total units</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <button
          onClick={() => setStockFilter('All')}
          className={`p-4 rounded-2xl border text-left transition-all ${stockFilter === 'All' ? 'border-stone-900 bg-stone-900 text-white' : 'bg-white border-stone-200 hover:border-stone-300'}`}
        >
          <div className={`flex items-center gap-2 mb-2 ${stockFilter === 'All' ? 'text-white/70' : 'text-stone-400'}`}>
            <Package className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wider">All Products</span>
          </div>
          <p className={`text-2xl font-bold ${stockFilter === 'All' ? 'text-white' : 'text-stone-900'}`}>{products.length}</p>
          <p className={`text-xs mt-0.5 ${stockFilter === 'All' ? 'text-white/60' : 'text-stone-400'}`}>{totalUnits} units total</p>
        </button>

        <button
          onClick={() => setStockFilter('out')}
          className={`p-4 rounded-2xl border text-left transition-all ${stockFilter === 'out' ? 'border-red-500 bg-red-500 text-white' : 'bg-white border-stone-200 hover:border-red-300'}`}
        >
          <div className={`flex items-center gap-2 mb-2 ${stockFilter === 'out' ? 'text-white/70' : 'text-red-400'}`}>
            <TrendingDown className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wider">Out of Stock</span>
          </div>
          <p className={`text-2xl font-bold ${stockFilter === 'out' ? 'text-white' : 'text-red-600'}`}>{outOfStockProducts.length}</p>
          <p className={`text-xs mt-0.5 ${stockFilter === 'out' ? 'text-white/60' : 'text-red-400'}`}>Needs reorder</p>
        </button>

        <button
          onClick={() => setStockFilter('low')}
          className={`p-4 rounded-2xl border text-left transition-all ${stockFilter === 'low' ? 'border-amber-500 bg-amber-500 text-white' : 'bg-white border-stone-200 hover:border-amber-300'}`}
        >
          <div className={`flex items-center gap-2 mb-2 ${stockFilter === 'low' ? 'text-white/70' : 'text-amber-500'}`}>
            <AlertTriangle className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wider">Low Stock</span>
          </div>
          <p className={`text-2xl font-bold ${stockFilter === 'low' ? 'text-white' : 'text-amber-600'}`}>{lowStockProducts.length}</p>
          <p className={`text-xs mt-0.5 ${stockFilter === 'low' ? 'text-white/60' : 'text-amber-400'}`}>≤10 units on variant</p>
        </button>

        <button
          onClick={() => setStockFilter('healthy')}
          className={`p-4 rounded-2xl border text-left transition-all ${stockFilter === 'healthy' ? 'border-emerald-500 bg-emerald-500 text-white' : 'bg-white border-stone-200 hover:border-emerald-300'}`}
        >
          <div className={`flex items-center gap-2 mb-2 ${stockFilter === 'healthy' ? 'text-white/70' : 'text-emerald-500'}`}>
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wider">Healthy</span>
          </div>
          <p className={`text-2xl font-bold ${stockFilter === 'healthy' ? 'text-white' : 'text-emerald-600'}`}>
            {products.length - outOfStockProducts.length - lowStockProducts.length}
          </p>
          <p className={`text-xs mt-0.5 ${stockFilter === 'healthy' ? 'text-white/60' : 'text-emerald-400'}`}>Well stocked</p>
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search products or SKU…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-stone-200 rounded-lg text-sm placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900"
          />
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
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-stone-200">
              <th className="pl-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider">Product</th>
              <th className="py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider">Collection</th>
              <th className="py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider">Category</th>
              <th className="py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider">Total Stock</th>
              <th className="py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider">Variants</th>
              <th className="py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider">Alerts</th>
              <th className="py-3 pr-4" />
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {filtered.map((p) => (
              <ProductRow key={p.id} product={p} />
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-stone-400">
            <Package className="w-8 h-8 mx-auto mb-3 opacity-40" />
            <p className="text-sm">No products match your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
