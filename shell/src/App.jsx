import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'

const Home = lazy(() => import('home/Home'))
const Settings = lazy(() => import('settings/Settings'))

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
        {/* Sidebar */}
        <aside style={{ width: '250px', backgroundColor: '#1a202c', color: '#edf2f7', padding: '24px 20px', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ marginBottom: '40px', color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>App Host</h2>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? 'active-link' : ''}
              style={({ isActive }) => ({ color: isActive ? '#63b3ed' : '#a0aec0', textDecoration: 'none', fontSize: '18px', fontWeight: isActive ? '600' : '400' })}
            >
              🏠 Dashboard
            </NavLink>
            <NavLink 
              to="/settings" 
              className={({ isActive }) => isActive ? 'active-link' : ''}
              style={({ isActive }) => ({ color: isActive ? '#63b3ed' : '#a0aec0', textDecoration: 'none', fontSize: '18px', fontWeight: isActive ? '600' : '400' })}
            >
              ⚙️ Settings
            </NavLink>
          </nav>
        </aside>

        {/* Main Content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <header style={{ height: '70px', backgroundColor: '#fff', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', padding: '0 30px', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}>
            <h3 style={{ margin: 0, color: '#2d3748', fontSize: '20px' }}>Microfrontend Architecture Shell</h3>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '15px', alignItems: 'center' }}>
              <span style={{ color: '#718096', fontSize: '14px' }}>Admin User</span>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#4299e1', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
            </div>
          </header>

          {/* Module Area */}
          <main style={{ padding: '30px', flex: 1, backgroundColor: '#f7fafc', overflowY: 'auto' }}>
            <Suspense fallback={<div style={{ padding: '20px', fontSize: '18px', color: '#718096' }}>Loading remote module...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
