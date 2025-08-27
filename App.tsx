import { useState } from "react";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#111827", color: "white", padding: 24 }}>
      <h1>✅ App 掛載成功</h1>
      <p>如果你看得到這段文字，代表 React / Vite OK，接著再換回你的版面即可。</p>
    </div>
  );
}


// NAVBAR — 功能欄在最上方 + 下拉
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const menus: Record<
    string,
    { label: string; items: { label: string; href: string }[] }
  > = {
    analyze: {
      label: "健檢功能",
      items: [
        { label: "貼上履歷文字", href: "#paste" },
        { label: "貼上職缺 JD", href: "#jd" },
        { label: "產出建議/分數", href: "#result" },
      ],
    },
    majors: {
      label: "校系客製",
      items: [
        { label: "資訊學院規則", href: "#it" },
        { label: "企管系規則", href: "#biz" },
      ],
    },
    resources: {
      label: "資源",
      items: [
        { label: "履歷範本", href: "#templates" },
        { label: "面試準備", href: "#interview" },
        { label: "常見問題", href: "#faq" },
      ],
    },
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-gray-950/80 backdrop-blur">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* 左側 LOGO 區 */}
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-white/10 ring-1 ring-white/20" />
          <div className="font-semibold tracking-tight">AI 履歷健檢</div>
          <span className="hidden sm:inline text-xs text-gray-400">
            for 靜宜資院 × 企管系
          </span>
        </div>

        {/* 桌機選單 */}
        <div className="hidden md:flex items-center gap-2 text-sm">
          {Object.entries(menus).map(([key, group]) => (
            <div
              key={key}
              className="relative"
              onMouseEnter={() => setOpenMenu(key)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="px-3 py-2 rounded-xl hover:bg-white/5 font-medium flex items-center gap-1">
                {group.label}
                <svg
                  className="h-4 w-4 opacity-70"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" />
                </svg>
              </button>
              {/* 下拉面板 */}
              {openMenu === key && (
                <div className="absolute left-0 mt-2 w-52 rounded-2xl border border-white/10 bg-gray-900/95 shadow-2xl ring-1 ring-white/10">
                  <ul className="py-2">
                    {group.items.map((it) => (
                      <li key={it.href}>
                        <a
                          href={it.href}
                          className="block px-3 py-2 hover:bg-white/5"
                        >
                          {it.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
          <a
            href="#login"
            className="ml-2 px-3 py-2 rounded-xl bg-white text-gray-900 font-semibold hover:bg-white/90"
          >
            進入登入
          </a>
        </div>

        {/* 手機選單切換 */}
        <button
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl hover:bg-white/5"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            aria-hidden
          >
            <path strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* 手機抽屜選單 */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-gray-950/95">
          <div className="mx-auto max-w-7xl px-4 py-3 space-y-3">
            {Object.values(menus).map((group) => (
              <details
                key={group.label}
                className="rounded-xl border border-white/10"
              >
                <summary className="cursor-pointer px-3 py-2 font-medium">
                  {group.label}
                </summary>
                <ul className="py-1">
                  {group.items.map((it) => (
                    <li key={it.href}>
                      <a
                        href={it.href}
                        className="block px-3 py-2 text-sm hover:bg-white/5"
                      >
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <a
              href="#login"
              className="block text-center px-3 py-2 rounded-xl bg-white text-gray-900 font-semibold"
            >
              進入登入
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

// HERO — 顯眼標題 + 專業科技風
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <BackgroundFX />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              <span className="block">AI 履歷健檢</span>
              <span className="mt-2 block text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-white/70">
                專業．精準．對齊職缺
              </span>
            </h1>
            <p className="mt-5 text-gray-300 text-base sm:text-lg max-w-xl">
              專為 <b>靜宜大學資訊學院</b> 與 <b>企管系</b> 設計的履歷優化工具：
              一鍵檢查 ATS 友善度、與 JD 的關聯性，以及可讀性，並提供可立即執行的修正建議。
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#login"
                className="px-5 py-3 rounded-2xl bg-white text-gray-900 font-semibold hover:bg-white/90"
              >
                進入登入
              </a>
              <a
                href="#features"
                className="px-5 py-3 rounded-2xl border border-white/20 font-medium hover:bg-white/5"
              >
                了解功能
              </a>
            </div>
            <div className="mt-4 text-xs text-gray-400">
              MVP 版僅示意畫面，下一步將加入登入頁與分析流程。
            </div>
          </div>

          {/* 右側卡片：玻璃霧面效果示意資料 */}
          <div className="flex lg:justify-end">
            <div className="w-full lg:w-9/12 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 shadow-2xl ring-1 ring-white/10">
              <div className="text-sm text-gray-300">預覽卡片</div>
              <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
                <GlassStat title="ATS Score" value="—" />
                <GlassStat title="關鍵字命中" value="—" />
              </div>
              <div className="mt-3 text-xs text-gray-400">
                登入後開始健檢，即可看到分數與建議。
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GlassStat({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 ring-1 ring-white/10">
      <div className="text-gray-400 text-xs">{title}</div>
      <div className="text-2xl font-extrabold">{value}</div>
    </div>
  );
}

// 橫向特色條（之後可連到各區段）
function FeatureStrips() {
  const items = [
    { k: "paste", title: "貼上履歷文字", desc: "先以純文字快速開始，後續支援 PDF/Word" },
    { k: "jd", title: "貼上職缺 JD", desc: "比對校系/職缺關鍵字，提升對齊度" },
    { k: "result", title: "產出建議/分數", desc: "強項、風險與 3 個立即動作" },
  ];
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid md:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <a
            key={it.k}
            href={`#${it.k}`}
            className="group rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition ring-1 ring-white/10"
          >
            <div className="text-xs text-gray-400">Feature {i + 1}</div>
            <div className="mt-1 font-semibold">{it.title}</div>
            <div className="mt-1 text-sm text-gray-300">{it.desc}</div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-6 text-center text-xs text-gray-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} AI 履歷健檢 · 主畫面 v1
      </div>
    </footer>
  );
}

// 背景特效：柔和網格 + 角落光暈（資訊科技感）
function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {/* 放大網格 */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.08]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* 角落光暈 */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
    </div>
  );
}
