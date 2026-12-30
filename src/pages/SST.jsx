
import { Link } from 'react-router-dom'

function SST() {
  const sections = [
    {
      name: 'History',
      description: 'Explore historical events and movements.',
      icon: '🏛️',
    },
    {
      name: 'Geography',
      description: 'Explore resources, agriculture and landscapes.',
      icon: '🌍',
    },
    {
      name: 'Civics',
      description: 'Understand democracy and political systems.',
      icon: '⚖️',
    },
    {
      name: 'Economics',
      description: 'Learn about development and the economy.',
      icon: '📊',
    },
  ]

  return (
    <div className="class-page">
      <header className="class-header">
        <Link to="/" className="logo">
          Brainfuel
        </Link>
        <Link to="/class-10" className="back-link">
          ← Back to Subjects
        </Link>
      </header>

      <main className="class-content">
        <p className="eyebrow">CBSE • CLASS 10 • SOCIAL SCIENCE</p>
        <h1>Social Science</h1>
        <p className="class-intro">
          Choose a section to explore its chapters and study materials.
        </p>

        <div className="subject-grid">
          {sections.map((section) => {
  const routes = {
    History: '/class-10/sst/history',
    Geography: '/class-10/sst/geography',
    Civics: '/class-10/sst/civics',
    Economics: '/class-10/sst/economics',
  }

  return (
    <Link
      to={routes[section.name]}
      className="subject-card"
      key={section.name}
    >
      <span className="subject-icon">{section.icon}</span>
      <h2>{section.name}</h2>
      <p>{section.description}</p>
      <span className="subject-link">
        Explore section →
      </span>
    </Link>
  )
})}
        </div>
      </main>
    </div>
  )
}

export default SST
