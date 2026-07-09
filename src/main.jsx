import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { JobsProvider } from './context/JobsContext.jsx'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <JobsProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </JobsProvider>
    </ThemeProvider>
  </React.StrictMode>,
)