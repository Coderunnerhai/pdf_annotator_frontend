import React from 'react'
import UploadForm from './components/UploadForm'
import FileList from './components/FileList'


export default function App() {
return (
<div style={{ maxWidth: 900, margin: '40px auto', fontFamily: 'sans-serif' }}>
<h1>PDF Uploader</h1>
<UploadForm />
<hr />
<FileList />
</div>
)
}
