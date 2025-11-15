import { useState } from 'react'

export default function App() {
  const [activeTab, setActiveTab] = useState('query-builder')

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>DragDropSQL - Data Intelligence Platform</h1>
      
      <div style={{ marginBottom: '20px', borderBottom: '1px solid #ddd' }}>
        <button onClick={() => setActiveTab('query-builder')} style={{ 
          padding: '10px 20px', 
          marginRight: '10px',
          backgroundColor: activeTab === 'query-builder' ? '#007bff' : '#f0f0f0',
          color: activeTab === 'query-builder' ? '#fff' : '#000',
          border: 'none',
          cursor: 'pointer'
        }}>
          Visual Query Builder
        </button>
        <button onClick={() => setActiveTab('connections')} style={{ 
          padding: '10px 20px',
          marginRight: '10px',
          backgroundColor: activeTab === 'connections' ? '#007bff' : '#f0f0f0',
          color: activeTab === 'connections' ? '#fff' : '#000',
          border: 'none',
          cursor: 'pointer'
        }}>
          Connections
        </button>
        <button onClick={() => setActiveTab('queries')} style={{ 
          padding: '10px 20px',
          marginRight: '10px',
          backgroundColor: activeTab === 'queries' ? '#007bff' : '#f0f0f0',
          color: activeTab === 'queries' ? '#fff' : '#000',
          border: 'none',
          cursor: 'pointer'
        }}>
          Saved Queries
        </button>
        <button onClick={() => setActiveTab('access')} style={{ 
          padding: '10px 20px',
          backgroundColor: activeTab === 'access' ? '#007bff' : '#f0f0f0',
          color: activeTab === 'access' ? '#fff' : '#000',
          border: 'none',
          cursor: 'pointer'
        }}>
          Access Control
        </button>
      </div>

      {activeTab === 'query-builder' && (
        <div>
          <h2>Visual Query Builder</h2>
          <p>Drag and drop SQL elements to build queries visually.</p>
          <div style={{ 
            border: '2px dashed #ccc', 
            padding: '40px', 
            textAlign: 'center',
            backgroundColor: '#fafafa'
          }}>
            Drop query elements here
          </div>
        </div>
      )}

      {activeTab === 'connections' && (
        <div>
          <h2>Connection Manager</h2>
          <form style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            maxWidth: '400px',
            gap: '10px'
          }}>
            <input placeholder="Connection Name" />
            <select>
              <option>PostgreSQL</option>
              <option>MySQL</option>
              <option>SQLite</option>
            </select>
            <input placeholder="Host" />
            <input placeholder="Port" type="number" />
            <input placeholder="Database" />
            <button type="button" style={{ padding: '10px', backgroundColor: '#28a745', color: '#fff', border: 'none', cursor: 'pointer' }}>
              Save Connection
            </button>
          </form>
        </div>
      )}

      {activeTab === 'queries' && (
        <div>
          <h2>Saved Queries</h2>
          <p>No queries saved yet.</p>
        </div>
      )}

      {activeTab === 'access' && (
        <div>
          <h2>Access Control</h2>
          <p>Manage user permissions and access rules.</p>
        </div>
      )}
    </div>
  )
}
