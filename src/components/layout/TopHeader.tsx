"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Moon,
  Sun,
  UserCheck,
  LogIn,
  X,
  Shield,
  Mail,
  Sparkles,
} from "lucide-react";

interface SearchItem {
  slug: string;
  title: string;
  typeLabel: string;
  eraName: string;
  displayDate?: string;
  href: string;
}

export function TopHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [dark, setDark] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [userName, setUserName] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState("");
  const [homeChromeVisible, setHomeChromeVisible] = useState(false);
  const [homeChromeImmediate, setHomeChromeImmediate] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("dvkt_theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
    const savedUser = localStorage.getItem("dvkt_user");
    if (savedUser) setUserName(savedUser);

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setLoginOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data.results || []);
      } catch {
        setResults([]);
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [query, searchOpen]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("dvkt_theme", next ? "dark" : "light");
  };

  const handleQuickLogin = (label: string) => {
    localStorage.setItem("dvkt_user", label);
    setUserName(label);
    setLoginOpen(false);
    window.dispatchEvent(new Event("dvkt-auth-change"));
  };

  const handleLogout = () => {
    localStorage.removeItem("dvkt_user");
    setUserName(null);
    window.dispatchEvent(new Event("dvkt-auth-change"));
  };

  const isHome3D = pathname === "/";

  useEffect(() => {
    if (!isHome3D) {
      setHomeChromeVisible(true);
      setHomeChromeImmediate(true);
      return;
    }

    setHomeChromeVisible(false);
    setHomeChromeImmediate(false);

    const onIntroChrome = (e: Event) => {
      const detail = (e as CustomEvent<{ visible?: boolean; immediate?: boolean }>)
        .detail;
      if (detail?.visible) {
        setHomeChromeImmediate(Boolean(detail.immediate));
        setHomeChromeVisible(true);
      }
    };
    window.addEventListener("dvkt-home-intro-chrome", onIntroChrome);
    const fallbackTimer = setTimeout(() => {
      setHomeChromeImmediate(false);
      setHomeChromeVisible(true);
    }, 6800);

    return () => {
      window.removeEventListener("dvkt-home-intro-chrome", onIntroChrome);
      clearTimeout(fallbackTimer);
    };
  }, [isHome3D]);

  const navItems = [
    { href: "/", label: "Trang chủ 3D" },
    { href: "/trieu-dai", label: "Triều đại" },
    { href: "/nhan-vat", label: "Nhân vật" },
    { href: "/su-kien", label: "Sự kiện" },
    { href: "/tu-sach", label: "Tủ sách" },
  ];

  return (
    <>
      <header
        className={
          isHome3D
            ? `relative z-40 w-full shrink-0 bg-[#142B1B]/75 backdrop-blur-md text-[#F8F8F4] border-b border-white/15 will-change-transform ${
                homeChromeImmediate
                  ? ""
                  : "transition-[transform,opacity] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              } ${
                homeChromeVisible
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-full opacity-0 pointer-events-none"
              }`
            : "sticky top-0 z-40 w-full bg-[#1F4429] text-[#F8F8F4] border-b-[1.5px] border-gold shadow-sm"
        }
      >
        <div
          className={
            isHome3D
              ? "w-full px-4 sm:px-6 h-[56px] flex items-center justify-between gap-4"
              : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4"
          }
        >
          {/* Left: Golden Official Logo + Brand & Nav */}
          <div className="flex items-center gap-6 min-w-0">
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <div
                className={`${
                  isHome3D ? "w-9 h-9" : "w-11 h-11"
                } rounded-lg overflow-hidden border-[1.5px] border-gold shadow-sm transition-transform duration-200 group-hover:scale-105 bg-[#162E1D]`}
              >
                <img
                  src="/images/logo.jpg"
                  alt="Logo Đại Việt Kỳ Thư"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-serif font-bold ${
                    isHome3D ? "text-sm sm:text-base" : "text-lg"
                  } tracking-wide leading-tight text-[#F8F8F4] group-hover:text-gold transition-colors`}
                >
                  ĐẠI VIỆT KỲ THƯ
                </span>
                <span className="text-[11px] text-[#C8D6CB]/90 hidden sm:block leading-tight">
                  Bách khoa Lịch sử Việt Nam
                </span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-1 rounded-lg ${
                      isHome3D ? "text-xs" : "text-sm"
                    } font-medium transition-all ${
                      active
                        ? isHome3D
                          ? "crystal-item-active text-[#E5BC63] font-semibold"
                          : "bg-[#16331E] text-gold border border-gold/40"
                        : "text-[#E6EDE8]/90 hover:text-[#E5BC63] hover:bg-white/[0.05]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Quick Search, Theme, Admin & Auth */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              className={`flex items-center gap-2 px-3.5 py-1.5 ${
                isHome3D
                  ? "rounded-full crystal-liquid-glass hover:border-[#E5BC63]/60"
                  : "rounded-sm bg-[#16331E] border border-gold/40 hover:border-gold"
              } text-xs text-[#DCE6DF] transition`}
              title="Tìm kiếm nhanh (Ctrl + K)"
            >
              <Search className="w-3.5 h-3.5 text-[#E5BC63]" />
              <span className="hidden sm:inline">Tra cứu nhanh...</span>
              <kbd className="hidden lg:inline px-1.5 py-0.5 text-[10px] rounded bg-white/10 text-[#E5BC63] font-mono">
                Ctrl K
              </kbd>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-sm bg-[#16331E] border border-white/10 hover:border-gold/50 text-[#E6EDE8] hover:text-gold transition"
              aria-label="Chuyển chế độ Sáng / Tối"
              title={dark ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối"}
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-[#16331E] border border-white/15 hover:border-gold text-xs font-medium text-[#E6EDE8] hover:text-gold transition"
            >
              <Shield className="w-3.5 h-3.5 text-gold" />
              <span>Admin</span>
            </Link>

            {userName ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#F8F8F4] text-[#1F4429] text-xs font-semibold hover:bg-gold hover:text-[#162E1D] transition"
                title="Bấm để đăng xuất"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span className="max-w-[110px] truncate">{userName}</span>
              </button>
            ) : (
              <button
                onClick={() => setLoginOpen(true)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[#F8F8F4] text-[#1F4429] text-xs font-semibold hover:bg-gold hover:text-[#162E1D] transition"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Đăng nhập</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Command-K Quick Wiki Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-card border border-border-strong rounded-lg shadow-floating overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border-default">
              <Search className="w-5 h-5 text-wiki-link shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Nhập tên nhân vật, bí danh, triều đại, trận đánh (VD: Trần Quốc Tuấn, Hồng Đức)..."
                className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-secondary focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="p-1 rounded hover:bg-surface text-ink-secondary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-border-default">
              {results.length === 0 ? (
                <div className="p-6 text-center text-sm text-ink-secondary">
                  Không tìm thấy mục từ phù hợp với &ldquo;{query}&rdquo;.
                </div>
              ) : (
                results.map((r) => (
                  <button
                    key={r.slug}
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(r.href);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-surface flex items-center justify-between gap-4 transition"
                  >
                    <div className="min-w-0">
                      <div className="font-serif font-bold text-sm text-ink-primary truncate">
                        {r.title}
                      </div>
                      <div className="text-xs text-ink-secondary mt-0.5">
                        {r.eraName} {r.displayDate ? `• ${r.displayDate}` : ""}
                      </div>
                    </div>
                    <span className="shrink-0 px-2 py-0.5 rounded-sm bg-wiki-bg text-wiki-link text-xs font-medium">
                      {r.typeLabel}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lightweight 1-Click Login Modal for Role User (Comments & Contributions) */}
      {loginOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLoginOpen(false)}
        >
          <div
            className="w-full max-w-md bg-card border border-border-strong rounded-lg shadow-floating p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-wiki-bg text-wiki-link text-xs font-medium mb-1.5">
                  <Sparkles className="w-3 h-3" /> Thành viên Đại Việt Kỳ Thư
                </span>
                <h3 className="font-serif font-bold text-xl text-ink-primary">
                  Đăng nhập 1-Click không mật khẩu
                </h3>
                <p className="text-xs text-ink-secondary mt-1">
                  Độc giả tra cứu hoàn toàn miễn phí. Đăng nhập chỉ dùng khi bạn muốn bình luận, lưu bài hoặc đóng góp sử liệu.
                </p>
              </div>
              <button
                onClick={() => setLoginOpen(false)}
                className="p-1 rounded hover:bg-surface text-ink-secondary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              <button
                onClick={() => handleQuickLogin("Độc giả Facebook")}
                className="w-full py-2.5 px-4 rounded-sm bg-[#1877F2] text-white text-sm font-semibold hover:opacity-95 transition flex items-center justify-center gap-2"
              >
                <span>Tiếp tục nhanh với Facebook</span>
              </button>
              <button
                onClick={() => handleQuickLogin("Độc giả Google")}
                className="w-full py-2.5 px-4 rounded-sm bg-surface border border-border-strong text-ink-primary text-sm font-semibold hover:bg-wiki-bg transition flex items-center justify-center gap-2"
              >
                <span>Tiếp tục nhanh với Google</span>
              </button>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-border-default" />
              <span className="shrink mx-3 text-xs text-ink-secondary">
                hoặc qua Email
              </span>
              <div className="flex-grow border-t border-border-default" />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const name = emailInput.split("@")[0]?.trim() || "Thành viên Sử Việt";
                handleQuickLogin(name);
              }}
              className="flex gap-2"
            >
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-ink-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="nhap-email@domain.com"
                  className="w-full pl-9 pr-3 py-2 rounded-sm bg-page border border-border-default text-sm focus:outline-none focus:border-brand"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-sm bg-brand text-ink-inverse text-sm font-semibold hover:bg-brand-hover transition"
              >
                Vào ngay
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
