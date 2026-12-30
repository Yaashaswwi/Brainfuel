import { Link } from 'react-router-dom'

function English() {
  const books = [
    {
      name: 'First Flight',
      icon: '📖',
      path: '/class-10/english/first-flight',
      description: 'Explore prose and poetry chapters.',
    },
    {
      name: 'Footprints Without Feet',
      icon: '📚',
      path: '/class-10/english/footprints',
      description: 'Explore supplementary reader chapters.',
    },
  ]

  return (
    <div className="class-page">
      <header className="class-header">
        <Link to="/" className="logo">Brainfuel</Link>
        <Link to="/class-10" className="back-link">
          ← Back to Subjects
        </Link>
      </header>

      <main className="class-content">
        <p className="eyebrow">CBSE • CLASS 10</p>
        <h1>English</h1>
        <p className="class-intro">
          Choose your English textbook to explore its chapters and resources.
        </p>

        <div className="subject-grid">
          {books.map((book) => (
            <Link to={book.path} className="subject-card" key={book.name}>
              <span className="subject-icon">{book.icon}</span>
              <h2>{book.name}</h2>
              <p>{book.description}</p>
              <span className="subject-link">Explore book →</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

export default English