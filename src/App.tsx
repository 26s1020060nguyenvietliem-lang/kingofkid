import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Search, ShoppingBag, X } from 'lucide-react';
import {
  CATEGORIES,
  FREE_SHIPPING_THRESHOLD,
  HERO_IMAGE,
  MATERIAL_PILLARS,
  PRODUCTS,
  Product,
  ProductCategory,
  formatVND,
} from './data/products';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ResilientImage } from './components/ResilientImage';

type SortOption = 'default' | 'price-asc' | 'price-desc';

const STORAGE_KEY = 'nen_studio_cart_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Tất Cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('default');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access failures
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write failures
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Tất Cả' || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.material.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortOption === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOption === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortOption]);

  const addItemToCart = (product: Product, color: string, size: string, openDrawer = false) => {
    const key = `${product.id}__${color}__${size}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { key, product, color, size, quantity: 1 }];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      setToastMessage(`Đã thêm ${product.name} (${size})`);
    }
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleNavCategoryJump = (category: ProductCategory) => {
    setSelectedCategory(category);
    const el = document.getElementById('bo-suu-tap');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#1A1918]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-[#E4E0D8] bg-[#F9F8F6]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight text-[#1A1918] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline"
          >
            NỀN Studio
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm text-[#6E6A63]"
          >
            <button
              type="button"
              onClick={() => handleNavCategoryJump('Tất Cả')}
              className="hover:text-[#1A1918] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bộ Sưu Tập
            </button>
            <button
              type="button"
              onClick={() => handleNavCategoryJump('Áo Khoác')}
              className="hover:text-[#1A1918] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Áo Khoác
            </button>
            <button
              type="button"
              onClick={() => handleNavCategoryJump('Quần')}
              className="hover:text-[#1A1918] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Quần & Váy
            </button>
            <a
              href="#chat-lieu"
              className="hover:text-[#1A1918] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Chất Liệu
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action (Cart Trigger) */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#1A1918] text-[#F9F8F6] hover:bg-[#33312E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6348] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">Giỏ hàng ({totalCartCount})</span>
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Section 1: Storefront Split Hero */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-8 pb-14 lg:pt-12 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-12">
            <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6">
              <div>
                <p className="text-xs text-[#6E6A63]">
                  Bộ sưu tập Thu Đông · Tủ đồ thiết yếu
                </p>
                <h1
                  className="mt-4 font-display font-medium text-[#1A1918] leading-[1.08] tracking-tight max-w-xl"
                  style={{
                    fontSize: 'clamp(2.5rem, 4.4vw, 3.85rem)',
                    textWrap: 'balance',
                  }}
                >
                  Tối giản trong từng đường cắt.
                </h1>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#4A4742]">
                  Trang phục đương đại tập trung vào phom dáng kiến trúc, tỷ lệ cân
                  bằng và chất liệu sợi tự nhiên bền vững cho nhịp sống hằng ngày.
                </p>

                <div className="mt-8">
                  <a
                    href="#bo-suu-tap"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#1A1918] text-[#F9F8F6] hover:bg-[#33312E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6348] focus-visible:ring-offset-2"
                  >
                    <span>Khám phá bộ sưu tập</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#E4E0D8] flex items-center justify-between gap-4 text-xs text-[#6E6A63]">
                <span>Sài Gòn Atelier</span>
                <span aria-hidden="true">·</span>
                <span>Vải sợi tự nhiên 100%</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">6 thiết kế chọn lọc</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full overflow-hidden bg-[#F0EEEA] border border-[#E4E0D8]">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Hai người mẫu mặc áo khoác lanh dáng dài và quần âu len tối giản trong không gian kiến trúc bê tông"
                  fallbackTitle="NỀN Studio Lookbook"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column studio commitment strip below hero */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#E4E0D8] divide-y lg:divide-y-0 lg:divide-x divide-[#E4E0D8]">
            <div className="py-4 pr-4 lg:px-5 lg:first:pl-0">
              <span className="text-xs text-[#6E6A63] tabular-nums">01. Chất liệu</span>
              <p className="mt-1 text-sm font-medium text-[#1A1918]">
                Lanh Bỉ, Len Merino & Lụa thô
              </p>
            </div>
            <div className="py-4 pl-4 lg:px-5">
              <span className="text-xs text-[#6E6A63] tabular-nums">02. Vận chuyển</span>
              <p className="mt-1 text-sm font-medium text-[#1A1918] tabular-nums">
                Miễn phí đơn từ {formatVND(FREE_SHIPPING_THRESHOLD)}
              </p>
            </div>
            <div className="py-4 pr-4 lg:px-5">
              <span className="text-xs text-[#6E6A63] tabular-nums">03. Chính sách</span>
              <p className="mt-1 text-sm font-medium text-[#1A1918]">
                Đổi kích cỡ miễn phí trong 30 ngày
              </p>
            </div>
            <div className="py-4 pl-4 lg:px-5 lg:last:pr-0">
              <span className="text-xs text-[#6E6A63] tabular-nums">04. Thanh toán</span>
              <p className="mt-1 text-sm font-medium text-[#1A1918]">
                Hỗ trợ kiểm tra hàng COD toàn quốc
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Collection Grid */}
        <section
          id="bo-suu-tap"
          className="mx-auto max-w-7xl px-6 lg:px-10 py-14 lg:py-20 border-t border-[#E4E0D8]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs text-[#6E6A63]">Danh mục sản phẩm</p>
              <h2 className="mt-1.5 font-display text-3xl md:text-4xl font-medium text-[#1A1918]">
                Thiết kế chọn lọc
              </h2>
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6E6A63]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm sản phẩm..."
                  aria-label="Tìm kiếm sản phẩm"
                  className="h-10 w-56 sm:w-64 pl-9 pr-3 text-xs bg-white border border-[#E4E0D8] text-[#1A1918] placeholder:text-[#9A958D] focus:outline-none focus:border-[#1A1918]"
                />
              </div>

              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                aria-label="Sắp xếp theo giá"
                className="h-10 px-3 text-xs bg-white border border-[#E4E0D8] text-[#1A1918] focus:outline-none focus:border-[#1A1918]"
              >
                <option value="default">Sắp xếp: Mặc định</option>
                <option value="price-asc">Giá: Thấp đến Cao</option>
                <option value="price-desc">Giá: Cao đến Thấp</option>
              </select>
            </div>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            className="mt-7 flex items-center gap-2 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Lọc theo danh mục"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1918] ${
                    isActive
                      ? 'bg-[#1A1918] text-[#F9F8F6] border-[#1A1918]'
                      : 'bg-transparent text-[#6E6A63] border-[#E4E0D8] hover:text-[#1A1918] hover:border-[#1A1918]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-12 border border-[#E4E0D8] bg-[#F0EEEA]/40 py-16 px-6 text-center">
              <p className="font-display text-2xl text-[#1A1918]">
                Không tìm thấy sản phẩm phù hợp
              </p>
              <p className="mt-2 text-sm text-[#6E6A63]">
                Thử thay đổi từ khóa tìm kiếm hoặc chọn lại danh mục tất cả.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Tất Cả');
                  setSearchQuery('');
                  setSortOption('default');
                }}
                className="mt-5 px-5 py-2.5 text-xs font-medium bg-[#1A1918] text-[#F9F8F6] hover:bg-[#33312E] transition-colors"
              >
                Đặt lại bộ lọc
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenDetail={(p) => setActiveProduct(p)}
                  onAddToCart={(p, color, size) => addItemToCart(p, color, size, false)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Craftsmanship & Material Philosophy */}
        <section
          id="chat-lieu"
          className="mx-auto max-w-7xl px-6 lg:px-10 py-16 lg:py-24 border-t border-[#E4E0D8]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-xs text-[#6E6A63]">Triết lý vật liệu</p>
              <h2
                className="mt-2 font-display text-3xl md:text-4xl font-medium text-[#1A1918] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Ít hơn về số lượng, sâu hơn về chất lượng sợi vải.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4742]">
                Mỗi thiết kế của NỀN Studio được phát triển dựa trên nguyên tắc loại bỏ
                chi tiết thừa, giữ lại kết cấu đường may chắc chắn và bảng màu trung tính
                dễ phối qua nhiều mùa.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E4E0D8] border-t border-b border-[#E4E0D8]">
              {MATERIAL_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="sm:col-span-4">
                    <span className="text-xs text-[#7A6348] tabular-nums">
                      {pillar.index}.
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-[#1A1918]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#6E6A63] tabular-nums">
                      {pillar.spec}
                    </p>
                  </div>
                  <p className="sm:col-span-8 text-sm leading-relaxed text-[#4A4742]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Section 4: Quiet Editorial Footer */}
      <footer className="border-t border-[#E4E0D8] bg-[#F0EEEA]/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <span className="font-display text-2xl font-medium text-[#1A1918]">
                NỀN Studio
              </span>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#6E6A63]">
                Không gian thời trang tối giản tại 42 Xuân Thủy, Thảo Điền, TP. Thủ Đức.
                Mở cửa hằng ngày từ 09:30 – 21:00.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-xs">
              <p className="font-semibold text-[#1A1918]">Khám phá</p>
              <ul className="space-y-2 text-[#6E6A63]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavCategoryJump('Tất Cả')}
                    className="hover:text-[#1A1918] transition-colors"
                  >
                    Tất cả sản phẩm
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavCategoryJump('Áo Khoác')}
                    className="hover:text-[#1A1918] transition-colors"
                  >
                    Áo Khoác & Blazer
                  </button>
                </li>
                <li>
                  <a href="#chat-lieu" className="hover:text-[#1A1918] transition-colors">
                    Nguồn gốc chất liệu
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#1A1918]">
                Nhận tin bộ sưu tập mới
              </p>
              {newsletterSubscribed ? (
                <div className="mt-3 flex items-center gap-2 text-xs text-[#2E5A36]">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Đã đăng ký nhận thông tin bộ sưu tập mới.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="mt-3 flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email của bạn"
                    aria-label="Email nhận tin bộ sưu tập"
                    className="h-10 flex-1 min-w-0 px-3 text-xs bg-white border border-[#E4E0D8] text-[#1A1918] placeholder:text-[#9A958D] focus:outline-none focus:border-[#1A1918]"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 text-xs font-medium bg-[#1A1918] text-[#F9F8F6] hover:bg-[#33312E] transition-colors whitespace-nowrap shrink-0"
                  >
                    Đăng ký
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#E4E0D8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6E6A63]">
            <span>© 2026 NỀN Studio. Bảo lưu mọi quyền.</span>
            <span>Giao hàng toàn quốc · Đổi trả trong 30 ngày</span>
          </div>
        </div>
      </footer>

      {/* Non-blocking Quick-Add Cart Toast */}
      {toastMessage && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-4 border border-[#E4E0D8] bg-[#1A1918] px-4 py-3 text-xs text-[#F9F8F6] shadow-xl"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="underline underline-offset-4 font-medium hover:text-[#D8CFC2] whitespace-nowrap shrink-0"
          >
            Xem giỏ hàng
          </button>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Đóng thông báo"
            className="text-[#9A958D] hover:text-[#F9F8F6]"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddAndOpenCart={(product, color, size) =>
          addItemToCart(product, color, size, true)
        }
      />

      {/* Slide-over Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
