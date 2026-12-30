import { Link } from 'react-router-dom'
import ChapterList from '../components/ChapterList'
import { class10Data } from '../data/class10Data'

function Prose() {
  return (
    <div className="class-page">
      <header className="class-header">
        <Link to="/" className="logo">
          Brainfuel
        </Link>

        <Link to="/class-10/english/first-flight" className="back-link">
          ← Back to First Flight
        </Link>
      </header>

      <main className="class-content">
        <p className="eyebrow">CBSE • CLASS 10 • ENGLISH</p>

        <h1>First Flight – Prose</h1>

        <p className="class-intro">
          Explore all your First Flight prose chapters.
        </p>

        <ChapterList
          chapters={class10Data.english.firstFlight.prose}
          basePath="/class-10/english/first-flight/prose"
        />
      </main>
    </div>
  )
}

export default Prose