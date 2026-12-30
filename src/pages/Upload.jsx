
import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { uploadStudyMaterial } from '../lib/storage'
import { class10Data } from '../data/class10Data'

const subjects = [
  { value: 'socialScience', label: 'Social Science' },
  { value: 'science', label: 'Science' },
  { value: 'mathematics', label: 'Mathematics' },
  { value: 'english', label: 'English' },
]

function getSections(subject) {
  if (subject === 'socialScience') {
    return Object.keys(class10Data.socialScience)
  }

  if (subject === 'science') {
    return Object.keys(class10Data.science)
  }

  if (subject === 'mathematics') {
    return ['Mathematics']
  }

  if (subject === 'english') {
    return [
      'First Flight – Prose',
      'First Flight – Poems',
      'Footprints Without Feet',
    ]
  }

  return []
}

function getChapters(subject, section) {
  if (subject === 'socialScience') {
    return class10Data.socialScience[section] || []
  }

  if (subject === 'science') {
    return class10Data.science[section] || []
  }

  if (subject === 'mathematics') {
    return class10Data.mathematics
  }

  if (subject === 'english') {
    if (section === 'First Flight – Prose') {
      return class10Data.english.firstFlight.prose
    }

    if (section === 'First Flight – Poems') {
      return class10Data.english.firstFlight.poems
    }

    if (section === 'Footprints Without Feet') {
      return class10Data.english.footprints
    }
  }

  return []
}

function getDatabaseSubject(subject) {
  return subjects.find(item => item.value === subject)?.label || ''
}

function Upload() {
  const [rows, setRows] = useState([])
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')

  function addFiles(event) {
    const files = Array.from(event.target.files || [])

    const newRows = files.map((file, index) => ({
      id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 10)}`,
      file,
      subject: '',
      section: '',
      chapterName: '',
      chapterSlug: '',
      resourceType: 'notes',
      status: 'Pending',
      error: '',
    }))

    setRows(current => [...current, ...newRows])
    setMessage('')
    event.target.value = ''
  }

  function updateRow(id, changes) {
    setRows(current =>
      current.map(row =>
        row.id === id ? { ...row, ...changes } : row
      )
    )
  }

  function removeRow(id) {
    setRows(current => current.filter(row => row.id !== id))
  }

  async function handleBulkUpload() {
    if (rows.length === 0 || uploading) return

    setUploading(true)
    setMessage('Uploading your files...')

    let successCount = 0
    let failedCount = 0

    for (const row of rows) {
      // Never upload a file that has already succeeded.
      if (row.status === 'Uploaded successfully') {
        continue
      }

      if (
        !row.subject ||
        !row.section ||
        !row.chapterSlug ||
        !row.chapterName
      ) {
        failedCount++

        updateRow(row.id, {
          status: 'Failed',
          error: 'Please select subject, section and chapter.',
        })

        continue
      }

      updateRow(row.id, {
        status: 'Uploading...',
        error: '',
      })

      try {
        // Generate a short, unique storage filename.
        const filePath = `${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 12)}.pdf`

        await uploadStudyMaterial(row.file, filePath)

        const { error } = await supabase
          .from('study_materials')
          .insert({
            class_level: '10',
            subject: getDatabaseSubject(row.subject),
            section: row.section,
            chapter_name: row.chapterName,
            chapter_slug: row.chapterSlug,
            resource_type: row.resourceType,
            file_path: filePath,
            is_published: true,
          })

        if (error) throw error

        successCount++

        updateRow(row.id, {
          status: 'Uploaded successfully',
          error: '',
        })
      } catch (err) {
        failedCount++

        updateRow(row.id, {
          status: 'Failed',
          error: err.message || 'Upload failed.',
        })
      }
    }

    setUploading(false)

    setMessage(
      `Finished! ${successCount} uploaded successfully. ${failedCount} failed.`
    )
  }

  const pendingRows = rows.filter(
    row => row.status !== 'Uploaded successfully'
  )

  return (
    <div className="class-page">
      <header className="class-header">
        <a href="/" className="logo">
          Brainfuel
        </a>

        <a href="/class-10" className="back-link">
          ← Back to Class 10
        </a>
      </header>

      <main className="class-content" style={{ maxWidth: '1100px' }}>
        <p className="eyebrow">BRAINFUEL ADMIN</p>

        <h1>Bulk Upload Study Materials</h1>

        <p className="class-intro">
          Select multiple PDFs and assign each file to its chapter
          and resource category.
        </p>

        <div
          className="subject-card"
          style={{
            padding: '25px',
            marginBottom: '25px',
          }}
        >
          <h2 style={{ marginTop: 0 }}>Select PDF Files</h2>

          <input
            type="file"
            accept="application/pdf,.pdf"
            multiple
            onChange={addFiles}
            disabled={uploading}
            style={{
              width: '100%',
              padding: '15px',
              border: '1px dashed #78958b',
              borderRadius: '10px',
              background: '#f7faf8',
            }}
          />

          <p style={{ color: '#66766f', fontSize: '14px' }}>
            You can select multiple PDF files together.
            You can also add more files later.
          </p>
        </div>

        {rows.length > 0 && (
          <>
            <h2>Selected Files ({rows.length})</h2>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
              }}
            >
              {rows.map((row, index) => {
                const sections = getSections(row.subject)
                const chapters = getChapters(row.subject, row.section)
                const completed = row.status === 'Uploaded successfully'

                return (
                  <div
                    className="subject-card"
                    key={row.id}
                    style={{
                      padding: '22px',
                      border: '1px solid #dce7e1',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '12px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <div>
                        <h3 style={{ margin: '0 0 6px' }}>
                          {index + 1}. {row.file.name}
                        </h3>

                        <p
                          style={{
                            color: '#718078',
                            fontSize: '13px',
                            margin: 0,
                          }}
                        >
                          {(row.file.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>

                      {!completed && (
                        <button
                          type="button"
                          onClick={() => removeRow(row.id)}
                          disabled={uploading}
                          style={{
                            background: '#fff0f0',
                            color: '#b42318',
                            border: 'none',
                            padding: '8px 12px',
                            borderRadius: '7px',
                            cursor: 'pointer',
                          }}
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns:
                          'repeat(auto-fit, minmax(210px, 1fr))',
                        gap: '14px',
                        marginTop: '20px',
                      }}
                    >
                      <label>
                        <span>Subject</span>
                        <select
                          value={row.subject}
                          disabled={uploading || completed}
                          onChange={event =>
                            updateRow(row.id, {
                              subject: event.target.value,
                              section: '',
                              chapterName: '',
                              chapterSlug: '',
                            })
                          }
                          style={fieldStyle}
                        >
                          <option value="">Select Subject</option>
                          {subjects.map(subject => (
                            <option
                              key={subject.value}
                              value={subject.value}
                            >
                              {subject.label}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label>
                        <span>Section</span>
                        <select
                          value={row.section}
                          disabled={!row.subject || uploading || completed}
                          onChange={event =>
                            updateRow(row.id, {
                              section: event.target.value,
                              chapterName: '',
                              chapterSlug: '',
                            })
                          }
                          style={fieldStyle}
                        >
                          <option value="">Select Section</option>
                          {sections.map(section => (
                            <option key={section} value={section}>
                              {section}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label>
                        <span>Chapter</span>
                        <select
                          value={row.chapterSlug}
                          disabled={!row.section || uploading || completed}
                          onChange={event => {
                            const chapter = chapters.find(
                              item => item.slug === event.target.value
                            )

                            updateRow(row.id, {
                              chapterName: chapter?.name || '',
                              chapterSlug: chapter?.slug || '',
                            })
                          }}
                          style={fieldStyle}
                        >
                          <option value="">Select Chapter</option>
                          {chapters.map(chapter => (
                            <option
                              key={chapter.slug}
                              value={chapter.slug}
                            >
                              {chapter.name}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label>
                        <span>Resource Type</span>
                        <select
                          value={row.resourceType}
                          disabled={uploading || completed}
                          onChange={event =>
                            updateRow(row.id, {
                              resourceType: event.target.value,
                            })
                          }
                          style={fieldStyle}
                        >
                          <option value="notes">Notes</option>
                          <option value="mind_map">Mind Maps</option>
                          <option value="pyqs">
                            Previous Year Questions
                          </option>
                        </select>
                      </label>
                    </div>

                    <p
                      style={{
                        marginBottom: 0,
                        marginTop: '16px',
                        fontWeight: '600',
                        color: completed
                          ? '#16803c'
                          : row.status === 'Failed'
                            ? '#b42318'
                            : '#66766f',
                      }}
                    >
                      {row.status}
                    </p>

                    {row.error && (
                      <p style={{ color: '#b42318', fontSize: '13px' }}>
                        {row.error}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              onClick={handleBulkUpload}
              disabled={uploading || pendingRows.length === 0}
              style={{
                marginTop: '25px',
                padding: '15px 28px',
                background:
                  uploading || pendingRows.length === 0
                    ? '#8da39b'
                    : '#183f38',
                color: 'white',
                border: 'none',
                borderRadius: '9px',
                fontWeight: '600',
                fontSize: '16px',
                cursor:
                  uploading || pendingRows.length === 0
                    ? 'not-allowed'
                    : 'pointer',
              }}
            >
              {uploading ? 'Uploading...' : 'Upload All PDFs'}
            </button>
          </>
        )}

        {message && (
          <div
            className="subject-card"
            style={{
              marginTop: '22px',
              padding: '18px',
              color: '#183f38',
            }}
          >
            {message}
          </div>
        )}
      </main>
    </div>
  )
}

const fieldStyle = {
  display: 'block',
  width: '100%',
  padding: '12px',
  marginTop: '7px',
  border: '1px solid #ccd9d2',
  borderRadius: '8px',
  background: 'white',
  color: '#183f38',
  fontSize: '14px',
}

export default Upload
