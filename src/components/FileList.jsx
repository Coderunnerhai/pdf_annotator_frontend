import React, { useEffect, useState } from 'react'

export default function FileList() {
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchFiles = async () => {
    setLoading(true)
    try {
      const res = await fetch('http://localhost:5000/api/files')
      const data = await res.json()
      setFiles(data)
    } catch (err) {
      console.error('Error fetching files:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFiles()
    const handler = () => fetchFiles()
    window.addEventListener('files:changed', handler)
    return () => window.removeEventListener('files:changed', handler)
  }, [])

  if (loading) return <div>Loading files...</div>

  return (
    <div>
      <h2>Uploaded PDFs</h2>
      {files.length === 0 && <div>No files yet</div>}
      <ul>
        {files.map(f => (
          <li key={f._id} style={{ marginBottom: 8 }}>
            <strong>{f.originalName}</strong> — {Math.round(f.size / 1024)} KB — uploaded{' '}
            {new Date(f.createdAt).toLocaleString()}
            <div style={{ marginTop: 4 }}>
              <a
                href={`http://localhost:5000/api/files/${f._id}/download`}
                target="_blank"
                rel="noreferrer"
              >
                Download
              </a>
              {' | '}
              <button
                onClick={async () => {
                  if (!confirm('Delete this file?')) return

                  try {
                    const res = await fetch(`http://localhost:5000/api/files/${f._id}`, {
                      method: 'DELETE',
                    })

                    if (!res.ok) {
                      const errorData = await res.json()
                      alert(`Failed to delete: ${errorData.message}`)
                      return
                    }

                    // Trigger a reload of the list
                    window.dispatchEvent(new Event('files:changed'))
                  } catch (err) {
                    console.error('Error deleting file:', err)
                    alert('Something went wrong while deleting the file.')
                  }
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}