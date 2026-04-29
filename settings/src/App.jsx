import './App.css'

function App() {
  return (
    <div className="settings-container" style={{ padding: '24px', backgroundColor: '#ddebf7', borderRadius: '12px', minHeight: '60vh', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h1 style={{ color: '#2e75b6' }}>⚙️ Application Settings</h1>
      <p style={{ color: '#1f4e79', fontSize: '18px' }}>
        Manage your preferences via this federated <b>Settings</b> module!
      </p>
      <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div style={{ padding: '16px', backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: '8px' }}>
          <h3>Profile Settings</h3>
          <p>Update your avatar and personal details here.</p>
        </div>
        <div style={{ padding: '16px', backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: '8px' }}>
          <h3>Notification Preferences</h3>
          <p>Toggle email and push notifications.</p>
        </div>
      </div>
    </div>
  )
}

export default App
