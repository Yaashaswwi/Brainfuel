import { Link } from 'react-router-dom'

function Science() {
  const sections = [
    { name: 'Physics', icon: '⚡', path: '/class-10/science/physics' },
    { name: 'Chemistry', icon: '🧪', path: '/class-10/science/chemistry' },
    { name: 'Biology', icon: '🧬', path: '/class-10/science/biology' },
  ]

  return (
    <div className="class-page">
      <header className="class-header">
        <Link to="/" className="logo">Brainfuel</Link>
        <Link to="/class-10" className="back-link">← Back to Subjects</Link>
      </header>

      <main className="class-content">
        <p className="eyebrow">CBSE • CLASS 10 • SCIENCE</p>
        <h1>Science</h1>
        <p className="class-intro">
          Choose a section to explore your study materials.
        </p>

        <div className="subject-grid">
          {sections.map((section) => (
            <Link to={section.path} className="subject-card" key={section.name}>
              <span className="subject-icon">{section.icon}</span>
              <h2>{section.name}</h2>
              <p>Explore your Class 10 {section.name} chapters and resources.</p>
              <span className="subject-link">Explore section →</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Science