import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import { v4 as uuidv4 } from "uuid";
import { PDFViewer, PDFLinkService } from "pdfjs-dist/web/pdf_viewer";

// Use CDN worker to avoid Vite import issues
pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";

export default function PdfViewer() {
  const { uuid } = useParams();
  const containerRef = useRef();
  const [pdfRecord, setPdfRecord] = useState(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [pageNum, setPageNum] = useState(1);
  const [scale, setScale] = useState(1.2);
  const [highlights, setHighlights] = useState([]);

  // Load PDF and highlights from backend
  useEffect(() => {
    async function load() {
      try {
        const { data: pdfList } = await API.get("/pdfs/list");
        console.log("UUID from URL:", uuid);
      console.log("PDF list:", pdfList);
        const rec = pdfList.find((r) => r.uuid === uuid);
        console.log("Selected PDF record:", rec);
        if (!rec) return alert("PDF not found");
        setPdfRecord(rec);

        // encode filename to handle spaces/special chars
        const url = `http://localhost:5100/uploads/${encodeURIComponent(rec.filename)}`;
const loadingTask = pdfjsLib.getDocument({ url });
const pdf = await loadingTask.promise;
setPdfDoc(pdf);
        setNumPages(pdf.numPages);

        const { data: savedHighlights } = await API.get(
          `/highlights/${uuid}`
        );
        setHighlights(savedHighlights);
      } catch (err) {
        console.error(err);
        alert("Failed to load PDF or highlights");
      }
    }
    load();
  }, [uuid]);

  // Render a page
  async function renderPage(pNum) {
  if (!pdfDoc) return;
  const page = await pdfDoc.getPage(pNum);
  const viewport = page.getViewport({ scale });
  const canvas = containerRef.current.querySelector(`#page-canvas-${pNum}`);
  const ctx = canvas.getContext("2d");

  canvas.width = viewport.width;
  canvas.height = viewport.height;
  canvas.style.width = `${viewport.width}px`;
  canvas.style.height = `${viewport.height}px`;

  // Render PDF page
  await page.render({ canvasContext: ctx, viewport }).promise;

  // Render text layer
  const textLayer = containerRef.current.querySelector(`#text-layer-${pNum}`);
  textLayer.innerHTML = ""; // Clear previous text
  textLayer.style.width = `${viewport.width}px`;
  textLayer.style.height = `${viewport.height}px`;

  const textContent = await page.getTextContent();

  const pdfLinkService = new PDFLinkService();
const pdfViewer = new PDFViewer({
  container: containerRef.current,
  linkService: pdfLinkService
});
pdfLinkService.setViewer(pdfViewer);

pdfViewer.setDocument(pdfDoc);

  // Handle highlights on text selection
  textLayer.onmouseup = async () => {
    const selection = window.getSelection();
    if (selection.isCollapsed) return;

    const range = selection.getRangeAt(0);
    const rects = Array.from(range.getClientRects()).map((r) => {
      const parentRect = containerRef.current.getBoundingClientRect();
      return {
        top: (r.top - parentRect.top) / viewport.height,
        left: (r.left - parentRect.left) / viewport.width,
        width: r.width / viewport.width,
        height: r.height / viewport.height,
      };
    });

    const selectedText = selection.toString();
    selection.removeAllRanges();

    try {
      const body = {
        pdfUuid: uuid,
        pageNumber: pNum,
        text: selectedText,
        rects,
        color: "#ffeb3b",
      };
      const { data } = await API.post("/highlights", body);
      setHighlights((prev) => [...prev, data]);
    } catch (err) {
      console.error(err);
      alert("Failed to save highlight");
    }
  };
}
  // Re-render page on PDF load, page change, or zoom
  useEffect(() => {
    if (!pdfDoc) return;
    renderPage(pageNum);
  }, [pdfDoc, pageNum, scale]);

  // Render highlights as absolute divs
  function renderHighlightsForPage(pNum) {
    return highlights
      .filter((h) => h.pageNumber === pNum)
      .map((h) =>
        h.rects.map((r, i) => (
          <div
            key={h.uuid + "-" + i}
            style={{
              position: "absolute",
              top: `${r.top * 100}%`,
              left: `${r.left * 100}%`,
              width: `${r.width * 100}%`,
              height: `${r.height * 100}%`,
              backgroundColor: h.color,
              opacity: 0.4,
              pointerEvents: "none",
            }}
          />
        ))
      );
  }

  return (
    <div>
      <h3>{pdfRecord?.title}</h3>

      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setPageNum((n) => Math.max(1, n - 1))}>Prev</button>
        <span style={{ margin: "0 10px" }}>
          {pageNum} / {numPages}
        </span>
        <button onClick={() => setPageNum((n) => Math.min(numPages, n + 1))}>
          Next
        </button>
        <button onClick={() => setScale((s) => s + 0.2)}>Zoom +</button>
        <button onClick={() => setScale((s) => Math.max(0.6, s - 0.2))}>Zoom -</button>
      </div>

      <div ref={containerRef} style={{ position: "relative", width: "fit-content" }}>
        <canvas id={`page-canvas-${pageNum}`} style={{ display: "block" }} />
        <div
          id={`text-layer-${pageNum}`}
          className="textLayer"
          style={{ position: "absolute", top: 0, left: 0, pointerEvents: "auto" }}
        />
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
          {renderHighlightsForPage(pageNum)}
        </div>
      </div>
    </div>
  );
}