import './App.css'

function App() {
  return (
    <div className="home-container" style={{ padding: '24px', backgroundColor: '#e2f0d9', borderRadius: '12px', minHeight: '60vh', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h1 style={{ color: '#385723' }}>🏠 Welcome to Home</h1>
      <p style={{ color: '#548235', fontSize: '18px' }}>
        This is a federated module served independently from the <b>Home</b> application.
      </p>
      <div style={{ marginTop: '20px', padding: '16px', backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: '8px' }}>
        <h3>Dashboard Highlights</h3>
        <ul>
          <li>User engagement increased by 15%</li>
          <li>System performance is optimal</li>
          <li>No pending tasks</li>
        </ul>
      </div>
    </div>
  )
}

export default App
