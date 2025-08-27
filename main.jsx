import React from 'react'
import ReactDOM from 'react-dom/client'

// 匯入主畫面 App.jsx
import App from './App.jsx'

// 匯入 Tailwind + 全域 CSS
import './index.css'

// 把 App 掛載到 index.html 裡的 <div id="root"></div>
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
