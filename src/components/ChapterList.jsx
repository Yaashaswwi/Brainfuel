
import { Link } from 'react-router-dom'

function ChapterList({ chapters, basePath }) {
  return (
    <div className="chapter-list">
      {chapters.map((chapter, index) => (
        <Link
          to={`${basePath}/${chapter.slug}`}
          className="chapter-row"
          key={chapter.slug}
        >
          <span className="chapter-number">
            {String(index + 1).padStart(2, '0')}
          </span>

          <span className="chapter-name">
            {chapter.name}
          </span>

          <span className="chapter-arrow">→</span>
        </Link>
      ))}
    </div>
  )
}

export default ChapterList
