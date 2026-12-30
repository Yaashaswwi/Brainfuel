
import { Link } from 'react-router-dom'
import ChapterList from '../components/ChapterList'
import { class10Data } from '../data/class10Data'

function Mathematics() {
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
        <p className="eyebrow">CBSE • CLASS 10</p>

        <h1>Mathematics</h1>

        <p className="class-intro">
          Explore all your Class 10 Mathematics chapters and study materials.
        </p>

        <ChapterList
          chapters={class10Data.mathematics}
          basePath="/class-10/mathematics"
        />
      </main>
    </div>
  )
}

export default Mathematics
