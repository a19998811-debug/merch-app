'use client';

import { useState, useCallback } from 'react';
import { products as initialProducts, collections } from '@/lib/data';
import { Product } from '@/lib/types';
import { Grid3X3, LayoutGrid, List, GripVertical, Eye, EyeOff, ChevronDown } from 'lucide-react';

type ViewMode = 'grid' | 'compact' | 'list';

function ProductTile({
  product,
  index,
  onDragStart,
  onDragOver,
  onDrop,
  dragging,
}: {
  product: Product;
  index: number;
  onDragStart: (index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDrop: (index: number) => void;
  dragging: number | null;
}) {
  const isDragging = dragging === index;

  return (
    <div
      draggable
      onDragStart={() => onDragStart(index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDrop={() => onDrop(index)}
      className={`group relative bg-white rounded-2xl border overflow-hidden cursor-grab active:cursor-grabbing transition-all select-none ${
        isDragging ? 'opacity-40 scale-95 border-stone-400' : 'border-stone-200 hover:shadow-md hover:border-stone-300'
      }`}
    >
      {/* Position badge */}
      <div className="absolute top-2 left-2 z-10 w-6 h-6 bg-stone-900/80 rounded-full flex items-center justify-center">
        <span className="text-[10px] font-bold text-white">{index + 1}</span>
      </div>

      {/* Drag handle */}
      <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 rounded-md p-0.5">
        <GripVertical className="w-4 h-4 text-stone-500" />
      </div>

      <div className="aspect-[3/4] bg-stone-100 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-3">
        <p className="text-xs font-semibold text-stone-900 truncate">{product.name}</p>
        <p className="text-[10px] text-stone-400 mt-0.5">${product.price}</p>
      </div>
    </div>
  );
}

function CompactTile({
  product,
  index,
  onDragStart,
  onDragOver,
  onDrop,
  dragging,
}: {
  product: Product;
  index: number;
  onDragStart: (index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDrop: (index: number) => void;
  dragging: number | null;
}) {
  const isDragging = dragging === index;

  return (
    <div
      draggable
      onDragStart={() => onDragStart(index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDrop={() => onDrop(index)}
      className={`group relative bg-white rounded-xl border overflow-hidden cursor-grab active:cursor-grabbing transition-all select-none ${
        isDragging ? 'opacity-40 scale-95 border-stone-400' : 'border-stone-200 hover:shadow-sm hover:border-stone-300'
      }`}
    >
      <div className="absolute top-1 left-1 z-10 w-5 h-5 bg-stone-900/80 rounded-full flex items-center justify-center">
        <span className="text-[9px] font-bold text-white">{index + 1}</span>
      </div>
      <div className="aspect-square bg-stone-100 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-2">
        <p className="text-[10px] font-semibold text-stone-900 truncate">{product.name}</p>
        <p className="text-[9px] text-stone-400">${product.price}</p>
      </div>
    </div>
  );
}

function ListRow({
  product,
  index,
  onDragStart,
  onDragOver,
  onDrop,
  dragging,
}: {
  product: Product;
  index: number;
  onDragStart: (index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDrop: (index: number) => void;
  dragging: number | null;
}) {
  const isDragging = dragging === index;

  return (
    <div
      draggable
      onDragStart={() => onDragStart(index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDrop={() => onDrop(index)}
      className={`flex items-center gap-4 p-3 bg-white rounded-xl border cursor-grab active:cursor-grabbing transition-all select-none ${
        isDragging ? 'opacity-40 border-stone-400' : 'border-stone-200 hover:shadow-sm hover:border-stone-300'
      }`}
    >
      <GripVertical className="w-4 h-4 text-stone-300 flex-shrink-0" />
      <div className="w-5 h-5 bg-stone-900 rounded-full flex items-center justify-center flex-shrink-0">
        <span className="text-[9px] font-bold text-white">{index + 1}</span>
      </div>
      <div className="w-12 h-12 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-stone-900 truncate">{product.name}</p>
        <p className="text-xs text-stone-400">{product.sku} · {product.category}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-bold text-stone-900">${product.price}</p>
        <p className="text-xs text-stone-400">{product.colors.length} colors</p>
      </div>
    </div>
  );
}

export default function MerchandisingPage() {
  const [collectionFilter, setCollectionFilter] = useState<string>(collections[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [board, setBoard] = useState<Product[]>(
    () => initialProducts
      .filter((p) => p.collectionId === collections[0].id && p.status === 'active')
      .sort((a, b) => (a.merchandiseOrder ?? 99) - (b.merchandiseOrder ?? 99))
  );
  const [dragging, setDragging] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);

  const handleCollectionChange = (id: string) => {
    setCollectionFilter(id);
    setBoard(
      initialProducts
        .filter((p) => p.collectionId === id && p.status === 'active')
        .sort((a, b) => (a.merchandiseOrder ?? 99) - (b.merchandiseOrder ?? 99))
    );
  };

  const handleDragStart = useCallback((index: number) => {
    setDragging(index);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
    setOverIndex(index);
  }, []);

  const handleDrop = useCallback((dropIndex: number) => {
    if (dragging === null || dragging === dropIndex) {
      setDragging(null);
      setOverIndex(null);
      return;
    }
    setBoard((prev) => {
      const next = [...prev];
      const [item] = next.splice(dragging, 1);
      next.splice(dropIndex, 0, item);
      return next;
    });
    setDragging(null);
    setOverIndex(null);
    setSaved(false);
  }, [dragging]);

  const handleDragEnd = useCallback(() => {
    setDragging(null);
    setOverIndex(null);
  }, []);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const activeCollection = collections.find((c) => c.id === collectionFilter);

  return (
    <div className="h-full flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-8 py-5 border-b border-stone-200 bg-white flex-shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Visual Merchandising</h1>
          <p className="text-sm text-stone-500 mt-0.5">Drag products to set their display order</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Collection selector */}
          <div className="relative">
            <select
              value={collectionFilter}
              onChange={(e) => handleCollectionChange(e.target.value)}
              className="appearance-none bg-white border border-stone-200 rounded-lg text-sm text-stone-700 pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-stone-900"
            >
              {collections.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" />
          </div>

          {/* View mode */}
          <div className="flex items-center bg-stone-100 rounded-lg p-1 gap-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-400 hover:text-stone-600'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('compact')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'compact' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-400 hover:text-stone-600'}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-400 hover:text-stone-600'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleSave}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              saved
                ? 'bg-emerald-600 text-white'
                : 'bg-stone-900 text-white hover:bg-stone-700'
            }`}
          >
            {saved ? 'Saved!' : 'Save Order'}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-8">
        {/* Collection info banner */}
        {activeCollection && (
          <div className="mb-6 p-4 bg-white rounded-2xl border border-stone-200 flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={activeCollection.heroImage} alt={activeCollection.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-stone-900">{activeCollection.name}</h2>
              <p className="text-xs text-stone-500">{activeCollection.season} {activeCollection.year} · {board.length} products</p>
              <p className="text-xs text-stone-400 mt-1">
                Launch: {new Date(activeCollection.launchDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <Eye className="w-4 h-4" />
              <span>Store preview order</span>
            </div>
          </div>
        )}

        {board.length === 0 ? (
          <div className="text-center py-20 text-stone-400">
            <EyeOff className="w-8 h-8 mx-auto mb-3 opacity-40" />
            <p className="text-sm">No active products in this collection</p>
          </div>
        ) : (
          <div
            onDragEnd={handleDragEnd}
            className={
              viewMode === 'list'
                ? 'space-y-2 max-w-2xl'
                : viewMode === 'compact'
                ? 'grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3'
                : 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'
            }
          >
            {board.map((product, index) =>
              viewMode === 'list' ? (
                <ListRow
                  key={product.id}
                  product={product}
                  index={index}
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  dragging={dragging}
                />
              ) : viewMode === 'compact' ? (
                <CompactTile
                  key={product.id}
                  product={product}
                  index={index}
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  dragging={dragging}
                />
              ) : (
                <ProductTile
                  key={product.id}
                  product={product}
                  index={index}
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  dragging={dragging}
                />
              )
            )}
          </div>
        )}

        {/* Drop zone indicator */}
        {dragging !== null && overIndex !== null && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-stone-900 text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg">
            Moving to position {overIndex + 1}
          </div>
        )}
      </div>
    </div>
  );
}
