
import { Link, useLocation } from 'react-router-dom'
import { class10Data } from '../data/class10Data'

function ChapterPage() {
  const location = useLocation()
  const slug = location.pathname.split('/').pop()

  const chapterGroups = [
    { chapters: class10Data.socialScience.history, basePath: '/class-10/sst/history', subject: 'History' },
    { chapters: class10Data.socialScience.geography, basePath: '/class-10/sst/geography', subject: 'Geography' },
    { chapters: class10Data.socialScience.civics, basePath: '/class-10/sst/civics', subject: 'Civics' },
    { chapters: class10Data.socialScience.economics, basePath: '/class-10/sst/economics', subject: 'Economics' },
    { chapters: class10Data.science.physics, basePath: '/class-10/science/physics', subject: 'Physics' },
    { chapters: class10Data.science.chemistry, basePath: '/class-10/science/chemistry', subject: 'Chemistry' },
    { chapters: class10Data.science.biology, basePath: '/class-10/science/biology', subject: 'Biology' },
    { chapters: class10Data.mathematics, basePath: '/class-10/mathematics', subject: 'Mathematics' },
    { chapters: class10Data.english.firstFlight.prose, basePath: '/class-10/english/first-flight/prose', subject: 'First Flight – Prose' },
    { chapters: class10Data.english.firstFlight.poems, basePath: '/class-10/english/first-flight/poems', subject: 'First Flight – Poems' },
    { chapters: class10Data.english.footprints, basePath: '/class-10/english/footprints', subject: 'Footprints Without Feet' },
  ]

  const currentGroup = chapterGroups.find(group =>
    group.chapters.some(chapter => chapter.slug === slug)
  )

  const currentChapter = currentGroup?.chapters.find(
    chapter => chapter.slug === slug
  )

  if (!currentChapter) {
    return <h1>Chapter not found</h1>
  }

  const resources = [
    {
      name: 'Notes',
      slug: 'notes',
      description: 'Detailed chapter notes for easy learning.',
      icon: '📝',
    },
    {
      name: 'PYQs / IMPs',
      slug: 'pyqs',
      description: 'Previous year questions and important questions.',
      icon: '📋',
    },
    {
      name: 'Mind Maps',
      slug: 'mindmaps',
      description: 'Quick visual revision of the chapter.',
      icon: '🧠',
    },
  ]

  return (
    <div className="class-page">
      <header className="class-header">
        <Link to="/" className="logo">
          Brainfuel
        </Link>

        <Link to={currentGroup.basePath} className="back-link">
          ← Back to {currentGroup.subject}
        </Link>
      </header>

      <main className="class-content">
        <p className="eyebrow">
          CBSE • CLASS 10 • {currentGroup.subject.toUpperCase()}
        </p>

        <h1>{currentChapter.name}</h1>

        <p className="class-intro">
          Choose the study material you want to explore.
        </p>

        <div className="subject-grid">
          {resources.map(resource => (
            <Link
              to={`/resource/${currentChapter.slug}/${resource.slug}`}
              className="subject-card"
              key={resource.slug}
            >
              <span className="subject-icon">{resource.icon}</span>
              <h2>{resource.name}</h2>
              <p>{resource.description}</p>
              <span className="subject-link">Explore →</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}

export default ChapterPage
