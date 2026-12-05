'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  Search, Menu, X, ChevronDown, Zap, Star, 
  Image as ImageIcon, Video, FileText, Code, Type, Music
} from 'lucide-react';
import { SEARCH_TOOLS, type SearchTool } from '@/lib/search-tools';

type ToolItem = {
  name: string;
  href: string;
  hot?: boolean;
  star?: boolean;
};

const BLOG_URL = 'https://blog.intooly.com';

const normalizeSearchText = (value: string) =>
  value
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .trim();

const TOOLS_MENU: Record<string, { icon: any; title: string; color: string; items: ToolItem[]; moreHref: string }> = {
  pdf: {
    icon: FileText,
    title: 'أدوات PDF',
    color: 'from-brand-500 to-brand-600',
    moreHref: '/tools/pdf',
    items: [
      { name: 'دمج PDF', href: '/tools/merge-pdf' },
      { name: 'ضغط PDF', href: '/tools/compress-pdf' },
      { name: 'تقسيم PDF', href: '/tools/split-pdf' },
      { name: 'تدوير PDF', href: '/tools/rotate-pdf' },
    ],
  },
  image: {
    icon: ImageIcon,
    title: 'أدوات الصور',
    color: 'from-orange-500 to-orange-600',
    moreHref: '/#image-tools',
    items: [
      { name: 'إزالة الخلفية AI', href: '/tools/background-remover' },
      { name: 'إزالة الأشياء من الصور', href: '/tools/magic-eraser', hot: true },
      { name: 'ضاغط الصور', href: '/tools/image-compressor' },
      { name: 'استوديو المنتجات', href: '/tools/product-photo-studio' },
      { name: 'تغيير حجم الصور', href: '/tools/image-resizer' },
    ],
  },
  video: {
    icon: Video,
    title: 'أدوات الفيديو',
    color: 'from-ink-700 to-ink-900',
    moreHref: '/#video-tools',
    items: [
      { name: 'ضاغط الفيديو', href: '/tools/video-compressor' },
      { name: 'محول الصيغ', href: '/tools/video-converter' },
      { name: 'إلى صوت', href: '/tools/video-to-audio' },
      { name: 'قص الفيديو', href: '/tools/video-trimmer' },
      { name: 'صانع الصور المصغّرة للفيديو', href: '/tools/video-thumbnail-maker', hot: true },
    ],
  },
  productivity: {
    icon: Zap,
    title: 'SEO والإنتاجية',
    color: 'from-emerald-500 to-emerald-700',
    moreHref: '/#productivity-tools',
    items: [
      { name: 'عدّاد الكلمات', href: '/tools/word-counter' },
      { name: 'مولّد الكلمات', href: '/tools/keyword-generator' },
      { name: 'مولّد QR', href: '/tools/qr-generator' },
    ],
  },
};
const MEGA_MENU_CATEGORIES: Record<string, {
  icon: any;
  title: string;
  color: string;
  items: ToolItem[];
  moreHref: string;
}> = {
  pdf: {
    icon: FileText,
    title: 'أدوات PDF',
    color: 'from-brand-500 to-brand-600',
    moreHref: '/tools/pdf',
    items: [
      { name: 'دمج PDF', href: '/tools/merge-pdf' },
      { name: 'ضغط PDF', href: '/tools/compress-pdf' },
      { name: 'تقسيم PDF', href: '/tools/split-pdf' },
      { name: 'تحويل PDF إلى Word', href: '/tools/pdf-to-word' },
      { name: 'حماية PDF', href: '/tools/protect-pdf' },
    ],
  },
  image: {
    icon: ImageIcon,
    title: 'أدوات الصور',
    color: 'from-orange-500 to-orange-600',
    moreHref: '/tools/images',
    items: [
      { name: 'إزالة الخلفية AI', href: '/tools/background-remover' },
      { name: 'إزالة الأشياء من الصور', href: '/tools/magic-eraser', hot: true },
      { name: 'ضاغط الصور', href: '/tools/image-compressor' },
      { name: 'استوديو صور المنتجات', href: '/tools/product-photo-studio' },
      { name: 'تغيير حجم الصور', href: '/tools/image-resizer' },
      { name: 'تحويل صيغ الصور', href: '/tools/image-converter' },
    ],
  },
  video: {
    icon: Video,
    title: 'أدوات الفيديو',
    color: 'from-ink-700 to-ink-900',
    moreHref: '/tools/video',
    items: [
      { name: 'محول صيغ الفيديو', href: '/tools/video-converter' },
      { name: 'ضاغط الفيديو', href: '/tools/video-compressor' },
      { name: 'تحويل الفيديو إلى صوت', href: '/tools/video-to-audio' },
      { name: 'قص الفيديو', href: '/tools/video-trimmer' },
      { name: 'صانع الصور المصغرة', href: '/tools/video-thumbnail-maker' },
    ],
  },
  audio: {
    icon: Music,
    title: 'أدوات الصوت',
    color: 'from-purple-500 to-purple-700',
    moreHref: '/tools/audio',
    items: [
      { name: 'محول الصوت', href: '/tools/audio-converter' },
      { name: 'إزالة الضوضاء', href: '/tools/audio-denoise' },
      { name: 'تحويل الصوت إلى نص', href: '/tools/audio-to-text' },
      { name: 'قص الصوت', href: '/tools/audio-trimmer' },
      { name: 'قص الأغاني', href: '/tools/song-cutter' },
    ],
  },
};
export default function Header() {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('pdf');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchTool[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // كشف التمرير
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // إغلاق البحث عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // فلترة جميع أدوات الموقع لحظياً
  useEffect(() => {
    const query = normalizeSearchText(searchQuery);

    if (!query) {
      setSearchResults([]);
      return;
    }

    const filtered = SEARCH_TOOLS.filter(tool =>
      [tool.name, ...tool.keywords].some(value =>
        normalizeSearchText(value).includes(query)
      )
    );

    setSearchResults(filtered);
  }, [searchQuery]);

  // إغلاق Mega Menu عند تغيير الصفحة
  const closeMegaMenu = () => setMegaMenuOpen(false);

  return (
    <>
      <header 
        ref={headerRef}
        onMouseLeave={() => setMegaMenuOpen(false)}
        className={`sticky top-0 z-50 transition-all duration-300 relative ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-sm' 
            : 'bg-white'
        }`}
      >
        {/* الخط الفاصل - رمادي فاتح يشبه الشادو */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-200/80"></div>

        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            
            {/* 1. الشعار - مع إغلاق الميجا مينو عند المرور */}
            <div 
              onMouseEnter={() => setMegaMenuOpen(false)}
              className="flex-shrink-0"
            >
              <Link 
                href="/" 
                className="flex items-center gap-3 group" 
                aria-label="intooly - الصفحة الرئيسية"
              >
                <div className="relative w-14 h-14 rounded-xl bg-ink-900 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-white">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                  </svg>
                  <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-brand-400 rounded-full border-2 border-white"></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-extrabold text-ink-900 leading-tight">intooly</span>
                  <span className="text-sm font-bold text-ink-600 leading-tight mt-0.5">أدوات مجانية احترافية</span>
                </div>
              </Link>
            </div>
            
            {/* 2. الصفحات الرئيسية + زر الأدوات */}
            <nav className="hidden lg:flex items-center gap-1 text-ink-700 mx-auto">
              
              {/* زر الأدوات - يفتح الـ Mega Menu */}
              <div
                className="relative"
                onMouseEnter={() => setMegaMenuOpen(true)}
              >
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg hover:bg-ink-100 transition-colors font-bold text-base">
                  <Zap className="w-4 h-4 text-brand-500" />
                  الأدوات
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${megaMenuOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>
              
              <a 
                href={BLOG_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                onMouseEnter={() => setMegaMenuOpen(false)}
                className="px-4 py-2 rounded-lg hover:bg-ink-100 transition-colors flex items-center gap-1 font-bold text-base"
              >
                المدونة
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              
              <Link 
                href="/about" 
                onMouseEnter={() => setMegaMenuOpen(false)}
                className="px-4 py-2 rounded-lg text-brand-600 font-bold text-base hover:bg-ink-100 transition-colors"
              >
                من نحن
              </Link>
              <Link 
                href="/contact" 
                onMouseEnter={() => setMegaMenuOpen(false)}
                className="px-4 py-2 rounded-lg font-bold text-base hover:bg-ink-100 transition-colors"
              >
                اتصل بنا
              </Link>
            </nav>
            
            {/* 3. مربع البحث والأدوات */}
            <div className="flex items-center gap-3" onMouseEnter={() => setMegaMenuOpen(false)}>
              <div ref={searchRef} className="relative hidden sm:block">
                <input 
                  type="search" 
                  placeholder="🔍 ابحث عن أداة..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className="w-40 md:w-56 px-4 py-2 rounded-full border border-ink-300 text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 bg-ink-50 transition"
                />
                
                {isSearchFocused && searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-ink-200 overflow-hidden z-50">
                    {searchResults.map((tool) => (
                      <Link
                        key={tool.href}
                        href={tool.href}
                        onClick={() => { setSearchQuery(''); setIsSearchFocused(false); }}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-brand-50 transition-colors border-b border-ink-100 last:border-0"
                      >
                        <Zap className="w-4 h-4 text-brand-500" />
                        <span className="text-sm font-medium text-ink-800">{tool.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* أيقونة البحث للجوال */}
<button 
  className="sm:hidden p-2 rounded-lg hover:bg-ink-100 transition-colors"
  onClick={() => setMobileSearchOpen(true)}
  aria-label="البحث"
>
  <Search className="w-5 h-5 text-ink-700" />
</button>

{/* زر القائمة */}
<button 
  className="lg:hidden p-2 rounded-lg hover:bg-ink-100 transition-colors"
  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
  aria-label="فتح القائمة"
>
  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
</button>
            </div>
          </div>
        </div>

        {/* ============= Mega Menu بعرض كامل الشاشة ============= */}
        {megaMenuOpen && (
          <div
            className="hidden lg:block absolute top-full left-0 right-0 w-full bg-white border-t border-ink-200 shadow-2xl z-40"
            onMouseEnter={() => setMegaMenuOpen(true)}
          >
            <div className="container mx-auto px-6 py-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {Object.entries(MEGA_MENU_CATEGORIES).map(([key, category]) => {
                  const isActive = activeCategory === key;
                  const CategoryIcon = category.icon;
                  return (
                    <div
                      key={key}
                      onMouseEnter={() => setActiveCategory(key)}
                      className={`min-w-0 transition-all duration-200 ${
                        isActive
                          ? 'bg-gradient-to-br from-brand-50 to-white border-2 border-brand-300 rounded-xl p-3 shadow-[0_4px_20px_-4px_rgba(234,179,8,0.35)]'
                          : 'bg-white border-2 border-transparent rounded-xl p-3'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                            isActive
                              ? 'bg-gradient-to-br from-brand-500 to-brand-600 shadow-[0_0_15px_rgba(234,179,8,0.5)]'
                              : 'bg-ink-100'
                          }`}
                        >
                          <CategoryIcon
                            className={`w-4 h-4 transition-colors duration-200 ${
                              isActive ? 'text-white' : 'text-ink-600'
                            }`}
                          />
                        </div>
                        <h3
                          className={`font-extrabold text-sm transition-colors duration-200 ${
                            isActive ? 'text-brand-700' : 'text-ink-900'
                          }`}
                        >
                          {category.title}
                        </h3>
                      </div>

                      <ul className="space-y-0.5">
                        {category.items.map((item, i) => (
                          <li key={i}>
                            <Link
                              href={item.href}
                              onClick={() => setMegaMenuOpen(false)}
                              className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs transition-all duration-200 ${
                                isActive
                                  ? 'text-ink-700 hover:bg-brand-100 hover:text-brand-700 hover:translate-x-1'
                                  : 'text-ink-600 hover:bg-brand-50 hover:text-brand-600 hover:translate-x-1'
                              }`}
                            >
                              <span className="w-1 h-1 rounded-full bg-brand-400 flex-shrink-0" />
                              <span className="font-medium whitespace-normal break-words leading-5">{item.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={category.moreHref}
                        onClick={() => setMegaMenuOpen(false)}
                        className={`mt-2 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                          isActive
                            ? 'bg-brand-500 text-white hover:bg-brand-600 shadow-sm'
                            : 'bg-ink-100 text-ink-700 hover:bg-brand-100 hover:text-brand-700'
                        }`}
                      >
                        المزيد من الأدوات
                        <svg
                          className="w-3 h-3 rotate-180"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}      </header>

      {/* ============= قائمة الجوال ============= */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
          <div className="absolute top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white shadow-2xl overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-ink-200 flex items-center justify-between">
              <span className="font-extrabold text-xl text-ink-900">القائمة</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 hover:bg-ink-100 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="p-4 space-y-2">
              {Object.entries(TOOLS_MENU).map(([key, category]) => (
                <details key={key} className="group border border-ink-200 rounded-xl overflow-hidden">
                  <summary className="flex items-center gap-3 p-4 cursor-pointer hover:bg-ink-50 font-bold text-ink-900">
                    <category.icon className="w-5 h-5 text-brand-500" />
                    <span>{category.title}</span>
                    <ChevronDown className="w-4 h-4 mr-auto group-open:rotate-180 transition-transform text-ink-400" />
                  </summary>
                  <ul className="bg-ink-50 py-2 space-y-1">
                    {category.items.map((item, i) => (
                      <li key={i}>
                        <Link href={item.href} onClick={() => setMobileMenuOpen(false)} className="block px-6 py-2.5 text-sm text-ink-600 hover:text-brand-600 hover:bg-white transition-colors">
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
              <div className="pt-4 space-y-2">
                <a href={BLOG_URL} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-xl font-bold hover:bg-ink-100">المدونة ↗</a>
                <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block p-4 rounded-xl font-bold text-brand-600">من نحن</Link>
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block p-4 rounded-xl font-bold hover:bg-ink-100">اتصل بنا</Link>
              </div>
            </nav>
          </div>
        </div>
      )}
          {/* ============= نافذة البحث على الجوال ============= */}
      {mobileSearchOpen && (
        <div className="sm:hidden fixed inset-0 z-[100] bg-white" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
          <div className="p-4 border-b border-ink-200">
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                <input
                  type="search"
                  placeholder="🔍 ابحث عن أداة..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 rounded-xl border-2 border-ink-200 text-base focus:outline-none focus:border-brand-500 bg-ink-50"
                  autoFocus
                />
              </div>
              <button
                onClick={() => {
                  setMobileSearchOpen(false);
                  setSearchQuery('');
                }}
                className="px-4 py-3 rounded-xl bg-ink-100 hover:bg-ink-200 font-bold text-sm"
              >
                إلغاء
              </button>
            </div>
          </div>
          
          {/* النتائج */}
          {searchQuery.trim().length > 0 && (
            <div className="p-4 space-y-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 100px)' }}>
              {searchResults.length > 0 ? (
                searchResults.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    onClick={() => {
                      setMobileSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-ink-50 hover:bg-brand-50 transition-colors"
                  >
                    <Zap className="w-5 h-5 text-brand-500 flex-shrink-0" />
                    <span className="text-base font-bold text-ink-800">{tool.name}</span>
                  </Link>
                ))
              ) : (
                <div className="text-center py-12 text-ink-500">
                  <p className="font-bold mb-2">لا توجد نتائج</p>
                  <p className="text-sm">جرب كلمة أخرى</p>
                </div>
              )}
            </div>
          )}
          
          {!searchQuery.trim() && (
            <div className="p-6 text-center text-ink-500">
              <p className="font-bold mb-2">🔍 ابحث عن أداة</p>
              <p className="text-sm">اكتب اسم الأداة أو جزءًا منه للبحث</p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
