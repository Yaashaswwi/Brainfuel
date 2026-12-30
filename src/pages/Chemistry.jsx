
import { Link } from 'react-router-dom'
import ChapterList from '../components/ChapterList'
import { class10Data } from '../data/class10Data'

function Chemistry() {
  return (
    <div className="class-page">
      <header className="class-header">
        <Link to="/" className="logo">
          Brainfuel
        </Link>

        <Link to="/class-10/science" className="back-link">
          ← Back to Science
        </Link>
      </header>

      <main className="class-content">
        <p className="eyebrow">CBSE • CLASS 10 • SCIENCE</p>

        <h1>Chemistry</h1>

        <p className="class-intro">
          Explore all your Class 10 Chemistry chapters and study materials.
        </p>

        <ChapterList
          chapters={class10Data.science.chemistry}
          basePath="/class-10/science/chemistry"
        />
      </main>
    </div>
  )
}

export default Chemistry
