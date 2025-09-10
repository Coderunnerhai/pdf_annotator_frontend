import React, { useState } from 'react'


export default function UploadForm() {
const [file, setFile] = useState(null)
const [message, setMessage] = useState('')


const handleSubmit = async (e) => {
e.preventDefault()
if (!file) return setMessage('Choose a PDF first')


const form = new FormData()
form.append('file', file)
// optional: add uploader name
form.append('uploader', 'anonymous')


try {
setMessage('Uploading...')
const res = await fetch('http://localhost:5000/api/files', {
method: 'POST',
body: form,
})


const data = await res.json()
if (!res.ok) throw new Error(data.message || 'Upload failed')


setMessage('Upload successful')
setFile(null)
// trigger event so FileList reloads (simple approach)
window.dispatchEvent(new Event('files:changed'))
} catch (err) {
setMessage(err.message)
}
}


return (
<form onSubmit={handleSubmit} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
<input
type="file"
accept="application/pdf"
onChange={e => setFile(e.target.files[0])}
/>
<button type="submit">Upload PDF</button>
<div>{message}</div>
</form>
)
}