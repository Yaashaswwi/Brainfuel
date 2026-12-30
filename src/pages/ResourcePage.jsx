
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { class10Data } from '../data/class10Data'

function ResourcePage() {
  const { chapterSlug, resourceType } = useParams()

  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const chapterGroups = [
    ...Object.entries(class10Data.socialScience).map(([section, chapters]) => ({
      chapters,
      subject: `Social Science – ${section}`,
    })),
    ...Object.entries(class10Data.science).map(([section, chapters]) => ({
      chapters,
      subject: `Science – ${section}`,
    })),
    {
      chapters: class10Data.mathematics,
      subject: 'Mathematics',
    },
    {
      chapters: class10Data.english.firstFlight.prose,
      subject: 'English – First Flight Prose',
    },
    {
      chapters: class10Data.english.firstFlight.poems,
      subject: 'English – First Flight Poems',
    },
    {
      chapters: class10Data.english.footprints,
      subject: 'English – Footprints Without Feet',
    },
  ]

  const currentGroup = chapterGroups.find(group =>
    group.chapters.some(chapter => chapter.slug === chapterSlug)
  )

  const currentChapter = currentGroup?.chapters.find(
    chapter => chapter.slug === chapterSlug
  )

  const resourceNames = {
    notes: 'Notes',
    pyqs: 'PYQs / IMPs',
    mindmaps: 'Mind Maps',
    mind_map: 'Mind Maps',
  }

  const databaseResourceType =
    resourceType === 'mindmaps' ? 'mind_map' : resourceType

  useEffect(() => {
    async function fetchMaterials() {
      setLoading(true)
      setError('')
      setMaterials([])

      try {
        const { data, error } = await supabase
          .from('study_materials')
          .select('*')
          .eq('chapter_slug', chapterSlug)
          .eq('resource_type', databaseResourceType)
          .eq('is_published', true)
          .order('created_at', { ascending: false })

        if (error) throw error

        const materialsWithUrls = (data || []).map(material => {
          const { data: urlData } = supabase.storage
            .from('study-materials')
            .getPublicUrl(material.file_path)

          return {
            ...material,
            pdfUrl: urlData.publicUrl,
          }
        })

        setMaterials(materialsWithUrls)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (currentChapter && resourceNames[resourceType]) {
      fetchMaterials()
    } else {
      setLoading(false)
    }
  }, [chapterSlug, resourceType, databaseResourceType])

  if (!currentChapter || !resourceNames[resourceType]) {
    return (
      <div className="class-page">
        <main className="class-content">
          <h1>Resource not found</h1>
          <Link to="/class-10">Back to Class 10</Link>
        </main>
      </div>
    )
  }

  return (
    <div className="class-page">
      <header className="class-header">
        <Link to="/" className="logo">
          Brainfuel
        </Link>

        <Link to="/class-10" className="back-link">
          ← Back to Class 10
        </Link>
      </header>

      <main className="class-content">
        <p className="eyebrow">
          CBSE • CLASS 10 • {currentGroup.subject.toUpperCase()}
        </p>

        <h1>{currentChapter.name}</h1>

        <p className="class-intro">{resourceNames[resourceType]}</p>

        {loading ? (
          <div className="subject-card" style={{ padding: '50px', textAlign: 'center' }}>
            <p>Loading study materials...</p>
          </div>
        ) : error ? (
          <div className="subject-card" style={{ padding: '40px', textAlign: 'center' }}>
            <h2>Unable to load materials</h2>
            <p>{error}</p>
          </div>
        ) : materials.length === 0 ? (
          <div className="subject-card" style={{ padding: '60px 20px', textAlign: 'center' }}>
            <span style={{ fontSize: '48px' }}>📄</span>
            <h2>Coming Soon!</h2>
            <p>
              The {resourceNames[resourceType]} PDF for {currentChapter.name}
              {' '}will be available here soon.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {materials.map((material, index) => (
              <div
                className="subject-card"
                key={material.id || material.file_path}
                style={{ padding: '25px' }}
              >
                <h2>{material.chapter_name}</h2>

                <p style={{ color: '#52645f', marginBottom: '15px' }}>
                  {resourceNames[resourceType]}
                </p>

                <iframe
                  src={material.pdfUrl}
                  title={`${material.chapter_name} PDF ${index + 1}`}
                  width="100%"
                  height="750px"
                  style={{ border: 'none', borderRadius: '10px' }}
                />

                <a
                  href={material.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-block',
                    marginTop: '18px',
                    padding: '12px 22px',
                    background: '#183f38',
                    color: '#ffffff',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    fontWeight: '600',
                  }}
                >
                  Open / Download PDF ↓
                </a>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default ResourcePage
