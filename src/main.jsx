import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'

// Initialize theme from localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme && savedTheme !== 'auto') {
  document.documentElement.setAttribute('data-theme', savedTheme);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)