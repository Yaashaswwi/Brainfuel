import { Link } from 'react-router-dom'

function FirstFlight() {
  const sections = [
    {
      name: 'Prose',
      icon: '📖',
      path: '/class-10/english/first-flight/prose',
      description: 'Explore all prose chapters.',
    },
    {
      name: 'Poems',
      icon: '📝',
      path: '/class-10/english/first-flight/poems',
      description: 'Explore all poems.',
    },
  ]

  return (
    <div className="class-page">
      <header className="class-header">
        <Link to="/" className="logo">
          Brainfuel
        </Link>

        <Link to="/class-10/english" className="back-link">
          ← Back to English
        </Link>
      </header>

      <main className="class-content">
        <p className="eyebrow">CBSE • CLASS 10 • ENGLISH</p>

        <h1>First Flight</h1>

        <p className="class-intro">
          Choose between prose and poems to explore your study materials.
        </p>

        <div className="subject-grid">
          {sections.map((section) => (
            <Link
              to={section.path}
              className="subject-card"
              key={section.name}
            >
              <span className="subject-icon">{section.icon}</span>
              <h2>{section.name}</h2>
              <p>{section.description}</p>
              <span className="subject-link">Explore section →</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

export default FirstFlight