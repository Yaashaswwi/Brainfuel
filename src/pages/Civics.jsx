
import { Link } from 'react-router-dom'
import ChapterList from '../components/ChapterList'
import { class10Data } from '../data/class10Data'

function Civics() {
  return (
    <div className="class-page">
      <header className="class-header">
        <Link to="/" className="logo">
          Brainfuel
        </Link>

        <Link to="/class-10/sst" className="back-link">
          ← Back to Social Science
        </Link>
      </header>

      <main className="class-content">
        <p className="eyebrow">CBSE • CLASS 10 • SOCIAL SCIENCE</p>

        <h1>Civics</h1>

        <p className="class-intro">
          Explore all your Class 10 Civics chapters and study materials.
        </p>

        <ChapterList
          chapters={class10Data.socialScience.civics}
          basePath="/class-10/sst/civics"
        />
      </main>
    </div>
  )
}

export default Civics
