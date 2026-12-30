import { Link } from 'react-router-dom'
import ChapterList from '../components/ChapterList'
import { class10Data } from '../data/class10Data'

function Footprints() {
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

        <h1>Footprints Without Feet</h1>

        <p className="class-intro">
          Explore all your supplementary reader chapters.
        </p>

        <ChapterList
          chapters={class10Data.english.footprints}
          basePath="/class-10/english/footprints"
        />
      </main>
    </div>
  )
}

export default Footprints