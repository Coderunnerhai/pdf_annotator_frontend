import React, { useEffect, useRef } from "react";

export default function PdfPage({ page, scale = 1.5 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const renderPage = async () => {
      const viewport = page.getViewport({ scale });
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      await page.render({ canvasContext: context, viewport }).promise;
    };

    renderPage();
  }, [page, scale]);

  return <canvas ref={canvasRef}></canvas>;
}