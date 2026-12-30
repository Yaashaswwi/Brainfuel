import { Link } from 'react-router-dom'

function Class10() {
  const subjects = [
    {
      name: 'English',
      description: 'First Flight & Footprints Without Feet',
      icon: '📖',
    },
    {
      name: 'Mathematics',
      description: 'Complete CBSE Mathematics',
      icon: '📐',
    },
    {
      name: 'Science',
      description: 'Physics, Chemistry & Biology',
      icon: '🔬',
    },
    {
      name: 'Social Science',
      description: 'History, Geography, Civics & Economics',
      icon: '🌍',
    },
  ]

  return (
    <div className="class-page">
      <header className="class-header">
        <a href="/" className="logo">Brainfuel</a>
        <a href="/" className="back-link">← Back to Home</a>
      </header>

      <main className="class-content">
        <p className="eyebrow">CBSE • CLASS 10</p>
        <h1>Choose your subject.</h1>
        <p className="class-intro">
          Pick a subject to explore notes, mind maps and important questions.
        </p>

        <div className="subject-grid">
         
{subjects.map((subject) => {
  const routes = {
    English: '/class-10/english',
    Mathematics: '/class-10/mathematics',
    Science: '/class-10/science',
    'Social Science': '/class-10/sst',
  }

  return (
    <Link
      to={routes[subject.name]}
      className="subject-card"
      key={subject.name}
    >
      <span className="subject-icon">{subject.icon}</span>
      <h2>{subject.name}</h2>
      <p>{subject.description}</p>
      <span className="subject-link">Explore subject →</span>
    </Link>
  )
})}

        </div>
      </main>
    </div>
  )
}

export default Class10
