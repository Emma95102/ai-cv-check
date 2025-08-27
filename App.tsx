import React, { useState } from "react";

// 主 App 元件
export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Navbar />
      <Hero />
      <FeatureStrips />
      <Footer />
      {/* 登入區塊佔位 */}
      <section id="login" className="py-24" />
    </div>
  );
}

// ---------- Navbar ----------
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const menus: Record<
    string,
    { label: string; items: { label: string; href: string }[] }
  > = {
    analyze: {
      label: "履歷健檢",
      items: [
        { label: "課程紀錄與經歷資料", href: "#paste" },
        { label: "個人特質測驗", href: "#jd" },
        { label: "優勢帶補足項分析", href: "#result" },
        { label: "履歷健康指數計算", href: "#acount" },
        { label: "現況總結與摘要", href: "#summary" },
        { label: "行動建議產生器", href: "#advise" },
        { label: "個人特質分析整合", href: "#personal" },
      ],
    },
  gradeReco: {
      label: "分年級推薦",
      items: [
        { label: "大一建議", href: "#year1" },
        { label: "大二建議", href: "#year2" },
        { label: "大三建議", href: "#year3" },
        { label: "大四建議", href: "#year4" },
        { label: "延畢生建議", href: "#year5" },
      ],
    },
    majors: {
      label: "個人品牌塑造",
      items: [
        { label: "品牌測驗（Gallup 天賦優勢）", href: "#brand" },
        { label: "Top 5 天賦優勢結果", href: "#advantages" },
        { label: "結果對應行動與展現", href: "#gallup" },
        { label: "品牌定位與個人優勢", href: "#position" },
        { label: "平台與展現方式推薦", href: "#platform" },
        { label: "品牌行動卡：書籍/技能/活動", href: "#activities" },
        { label: "My Brand Canvas 設計", href: "#introduction" },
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
    proposal: {
      label: "建議書產出",
      items: [
        { label: "快速大綱", href: "#proposal-outline" },
        { label: "完整建議書", href: "#proposal-full" },
        { label: "下載 PDF", href: "#proposal-download" },
      ],
    },
  };

  return (
    <header className="sticky top-0 z-40 bg-emerald-500 text-white">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* 左側 LOGO 區 */}
        <div className="flex items-center gap-3">
          {/* LOGO 圓圈（把 logo.jpg 放到 public/logo.jpg） */}
          <div className="h-8 w-8 rounded-xl overflow-hidden ring-1 ring-white/30 bg-white">
            <img
              src="/logo.jpg"
              alt="Logo"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="font-semibold tracking-tight">AI 履歷健檢</div>
          <span className="hidden sm:inline text-xs tracking-tight">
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
              <button className="px-3 py-2 rounded-xl hover:bg-white/10 font-medium flex items-center gap-1">
                {group.label}
                <svg
                  className="h-4 w-4 opacity-80"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" />
                </svg>
              </button>

              {/* 下拉面板（綠系） */}
              {openMenu === key && (
                <div className="absolute left-0 mt-2 w-56 rounded-2xl border border-gray-200 bg-gray-100 text-gray-800 shadow-2xl ring-1 ring-gray-200">
                  <ul className="py-2">
                    {group.items.map((it) => (
                      <li key={it.href}>
                        <a
                          href={it.href}
                          className="block px-3 py-2 hover:bg-gray-200"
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
            className="ml-2 px-3 py-2 rounded-xl bg-white text-green-700 font-semibold hover:bg-white/90"
          >
            進入登入
          </a>
        </div>

        {/* 手機選單切換 */}
        <button
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl hover:bg-white/10"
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

      {/* 手機抽屜選單（綠系） */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/20 bg-green-600/95 text-white">
          <div className="mx-auto max-w-7xl px-4 py-3 space-y-3">
            {Object.values(menus).map((group) => (
              <details key={group.label} className="rounded-xl border border-white/20">
                <summary className="cursor-pointer px-3 py-2 font-medium">
                  {group.label}
                </summary>
                <ul className="py-1">
                  {group.items.map((it) => (
                    <li key={it.href}>
                      <a
                        href={it.href}
                        className="block px-3 py-2 text-sm hover:bg-white/10"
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
              className="block text-center px-3 py-2 rounded-xl bg-white text-green-700 font-semibold"
            >
              進入登入
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

// ---------- Hero ----------
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <BackgroundFX />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              <span className="block">AI 履歷健檢</span>
              <span className="mt-2 block">專業．精準．對齊職缺</span>
            </h1>
            <p className="mt-5 text-gray-700 text-base sm:text-lg max-w-xl">
              專為 <b>靜宜大學資訊學院</b> 與 <b>企管系</b> 設計的履歷優化工具：
              一鍵檢查 ATS 友善度、與 JD 的關聯性，以及可讀性，並提供可立即執行的修正建議。
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#login"
                className="px-5 py-3 rounded-2xl bg-green-600 text-white font-semibold hover:bg-green-700"
              >
                進入測驗
              </a>
              <a
                href="#features"
                className="px-5 py-3 rounded-2xl border border-gray-300 font-medium hover:bg-gray-50"
              >
                查看職缺
              </a>
            </div>
            <div className="mt-4 text-xs text-gray-600">
              下一步將加入登入頁與分析流程。
            </div>
          </div>

          {/* 右側卡片（白底配色調整） */}
          <div className="flex lg:justify-end">
            <div className="w-full lg:w-9/12 rounded-3xl border border-gray-200 bg-white p-5 shadow-2xl ring-1 ring-gray-200">
              <div className="text-sm text-gray-600">預覽卡片</div>
              <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
                <GlassStat title="ATS Score" value="—" />
                <GlassStat title="關鍵字命中" value="—" />
              </div>
              <div className="mt-3 text-xs text-gray-500">
                登入後開始健檢，即可看到分數與建議。
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- GlassStat ----------
function GlassStat({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 ring-1 ring-gray-200">
      <div className="text-gray-500 text-xs">{title}</div>
      <div className="text-2xl font-extrabold text-gray-900">{value}</div>
    </div>
  );
}

// ---------- FeatureStrips ----------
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
            className="group rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:bg-gray-100 transition ring-1 ring-gray-200"
          >
            <div className="text-xs text-gray-500">Feature {i + 1}</div>
            <div className="mt-1 font-semibold text-gray-900">{it.title}</div>
            <div className="mt-1 text-sm text-gray-700">{it.desc}</div>
          </a>
        ))}
      </div>
    </section>
  );
}

// ---------- Footer ----------
function Footer() {
  return (
    <footer className="border-t border-gray-200 py-6 text-center text-xs text-gray-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} AI 履歷健檢 · 主畫面 v1
      </div>
    </footer>
  );
}

// ---------- BackgroundFX ----------
function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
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
      {/* 角落光暈（在白底下淡一點） */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-green-500/10 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
    </div>
  );
}
