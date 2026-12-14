'use client';

import { useState, useEffect, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import Link from 'next/link';
import { Search, Zap, ArrowLeft } from 'lucide-react';
import { SEARCH_TOOLS, type SearchTool } from '@/lib/search-tools';

const normalizeSearchText = (value: string) =>
  value
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .trim();

export default function HeroSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchTool[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // البحث الفوري بنفس منطق الهيدر
  useEffect(() => {
    const normalizedQuery = normalizeSearchText(query);

    if (!normalizedQuery) {
      setResults([]);
      setSelectedIndex(-1);
      return;
    }

    const filtered = SEARCH_TOOLS.filter((tool) =>
      [tool.name, ...tool.keywords].some((value) =>
        normalizeSearchText(value).includes(normalizedQuery)
      )
    );

    setResults(filtered);
    setSelectedIndex(-1);
  }, [query]);

  // إغلاق القائمة عند النقر خارج مربع البحث
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsFocused(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // التنقل باستخدام لوحة المفاتيح
  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      setIsFocused(false);
      setQuery('');
      return;
    }

    if (results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault();
      window.location.href = results[selectedIndex].href;
    }
  }

  function clearSearch() {
    setQuery('');
    setResults([]);
    setSelectedIndex(-1);
    setIsFocused(false);
  }

  const showDropdown = isFocused && query.trim().length > 0;

  return (
    <div ref={wrapperRef} className="relative max-w-xl mx-auto">
      <div className="relative">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder="ابحث عن أداة، مثل ضغط الصور أو تحويل PDF..."
          className="w-full pr-11 pl-4 py-3 md:py-3.5 rounded-xl border-2 border-white/50 bg-white text-sm md:text-base focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-200/50 transition"
          style={{
            boxShadow:
              '0 10px 30px -5px rgba(202,138,4,0.6), 0 5px 15px -3px rgba(202,138,4,0.4)',
          }}
          aria-label="البحث في الأدوات"
          autoComplete="off"
        />
      </div>

      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-ink-200 shadow-2xl overflow-hidden z-50">
          {results.length > 0 ? (
            <ul className="max-h-96 overflow-y-auto">
              {results.map((tool, idx) => (
                <li key={tool.href}>
                  <Link
                    href={tool.href}
                    onClick={clearSearch}
                    className={`flex items-center gap-3 px-4 py-3 transition-colors border-b border-ink-100 last:border-0 ${
                      idx === selectedIndex ? 'bg-brand-50' : 'hover:bg-brand-50'
                    }`}
                  >
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-brand-100 flex items-center justify-center">
                      <Zap className="w-4 h-4 text-brand-600" />
                    </div>

                    <div className="flex-1 min-w-0 text-right">
                      <p className="text-sm font-bold text-ink-900 truncate">
                        {tool.name}
                      </p>
                    </div>

                    <ArrowLeft className="w-4 h-4 text-ink-400 flex-shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-8 text-center">
              <p className="text-sm font-bold text-ink-700 mb-1">
                لا توجد نتائج
              </p>
              <p className="text-xs text-ink-500">
                جرّب كلمات أخرى أو تصفّح الأدوات
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}