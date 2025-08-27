import React from "react";
import ReactDOM from "react-dom/client";

// 匯入主畫面 App.tsx
import App from "./App";

// 匯入 Tailwind + 全域 CSS
import "./index.css";

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("根節點 #root 不存在。請檢查 index.html 是否有 <div id=\"root\"></div>");
}

// 把 App 掛載到 index.html 裡的 <div id="root"></div>
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
