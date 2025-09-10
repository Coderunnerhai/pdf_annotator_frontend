import React, {useEffect, useState} from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Dashboard(){
  const [list,setList] = useState([]);
  const [file,setFile] = useState(null);
  const nav = useNavigate();

  async function fetchList(){ const { data } = await API.get("/pdfs/list"); setList(data); }
  useEffect(()=>{ fetchList(); },[]);

  async function upload(e){
    e.preventDefault();
    if (!file) return alert("Choose file");
    const fd = new FormData(); fd.append("file", file);
    try{ await API.post("/pdfs/upload", fd, { headers: { 'Content-Type': 'multipart/form-data' } }); fetchList(); setFile(null); }
    catch(err){ alert(err.response?.data?.message || "Upload failed"); }
  }

  return (
    <div>
      <h2>Your library</h2>
      <form onSubmit={upload}>
        <input type="file" accept="application/pdf" onChange={e=>setFile(e.target.files[0])}/>
        <button>Upload</button>
      </form>
      <ul>
        {list.map(pdf=>(
          <li key={pdf.uuid}>
            <strong>{pdf.title}</strong>
            <button onClick={()=>nav(`/pdf/${pdf.uuid}`)}>Open</button>
            <button onClick={async()=>{ const newTitle = prompt("New name", pdf.title); if(newTitle) { await API.put(`/pdfs/rename/${pdf.uuid}`, { title: newTitle }); fetchList(); } }}>Rename</button>
            <button onClick={async()=>{ if(confirm("Delete?")){ await API.delete(`/pdfs/delete/${pdf.uuid}`); fetchList(); } }}>Delete</button>
            <a href={`http://localhost:5100/uploads/${pdf.filename}`} target="_blank" rel="noreferrer">Download</a>
          </li>
        ))}
      </ul>
    </div>
  );
}