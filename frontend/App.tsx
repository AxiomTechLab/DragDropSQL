import { useState } from 'react'
import QueryBuilder from './components/QueryBuilder/QueryBuilder'
import './App.css'

export default function App() {
  const [activeTab, setActiveTab] = useState('query-builder')

  return (
    <div className="app">
      <header className="app-header">
        <h1>DragDropSQL</h1>
        <p className="subtitle">Visual Data Query & Reconciliation Platform</p>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-btn ${activeTab === 'query-builder' ? 'active' : ''}`}
          onClick={() => setActiveTab('query-builder')}
        >
          Visual Query Builder
        </button>
        <button
          className={`nav-btn ${activeTab === 'connections' ? 'active' : ''}`}
          onClick={() => setActiveTab('connections')}
        >
          Connections
        </button>
        <button
          className={`nav-btn ${activeTab === 'queries' ? 'active' : ''}`}
          onClick={() => setActiveTab('queries')}
        >
          Saved Queries
        </button>
        <button
          className={`nav-btn ${activeTab === 'access' ? 'active' : ''}`}
          onClick={() => setActiveTab('access')}
        >
          Access Control
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'query-builder' && (
          <section className="tab-content">
            <h2>Visual Query Builder</h2>
            <p className="description">
              Drag and drop SQL elements to build queries visually. No SQL
              syntax required.
            </p>
            <QueryBuilder />
          </section>
        )}

        {activeTab === 'connections' && (
          <section className="tab-content">
            <h2>Connection Manager</h2>
            <p className="description">Manage database connections</p>
            <div style={{ padding: '20px', background: 'white', borderRadius: '6px' }}>
              Coming Soon
            </div>
          </section>
        )}

        {activeTab === 'queries' && (
          <section className="tab-content">
            <h2>Saved Queries</h2>
            <p className="description">View and manage your saved queries</p>
            <div style={{ padding: '20px', background: 'white', borderRadius: '6px' }}>
              Coming Soon
            </div>
          </section>
        )}

        {activeTab === 'access' && (
          <section className="tab-content">
            <h2>Access Control</h2>
            <p className="description">
              Manage user permissions and access rules
            </p>
            <div style={{ padding: '20px', background: 'white', borderRadius: '6px' }}>
              Coming Soon
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
