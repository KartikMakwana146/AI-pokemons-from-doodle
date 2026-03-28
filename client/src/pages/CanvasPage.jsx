import { useEffect , useRef , useState } from "react";
import { Link } from 'react-router-dom';

export default function CanvasPage() {

  const canvasRef = useRef(null);

  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(3);
  const [isErasing, setIsErasing] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);
  const palette = ['#000000', '#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#737373', '#ffffff'];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let isDrawing = false;

    const startDrawing = (e) => {
      isDrawing = true;
      ctx.beginPath();
      ctx.moveTo(e.offsetX, e.offsetY);
    }

    const stopDrawing = () => {
      isDrawing = false;
      ctx.closePath();
    }

    const draw = (e) => {
      if(!isDrawing) return;

      ctx.lineWidth = brushSize;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.globalCompositeOperation = isErasing
        ? "destination-out"
        : "source-over";

      ctx.strokeStyle = color;

      ctx.lineTo(e.offsetX, e.offsetY);
      ctx.stroke();
    }
    
    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mouseleave", stopDrawing);
    canvas.addEventListener("mousemove", draw);

    return () => {
      canvas.removeEventListener("mousedown", startDrawing);
      canvas.removeEventListener("mouseup", stopDrawing);
      canvas.removeEventListener("mouseleave", stopDrawing);
      canvas.removeEventListener("mousemove", draw);
    };
  }, [brushSize, color, isErasing]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  const sendToBackend = async () => {
    const canvas = canvasRef.current;
    const doodle = canvas.toDataURL("image/png");

    const res = await fetch("http://localhost:3000/generate-pokemon", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ doodle }),
    })

    const data = await res.json();
    console.log(data);
    setGeneratedImage(data.image);
  }
    
  return (
    <div className='page-shell'>
      <header className='top-nav'>
        <div className='brand'>Doodle Almon</div>

        <div className='top-actions'>

          <span className='nav-link active'>Generator</span>
          <Link to='/' className='nav-link'>
            Gallery
          </Link>
        </div>
      </header>

      <main className='generator-wrap'>
        <section className='panel left-panel'>
          <h1>Doodle Area</h1>
          <p className='helper-label'>Choose a color:</p>

          <div className='color-row'>
            {palette.map((swatch) => (
              <button
                key={swatch}
                className={`color-swatch ${swatch === color && !isErasing ? 'selected' : ''}`}
                style={{ backgroundColor: swatch }}
                onClick={() => {
                  setIsErasing(false);
                  setColor(swatch);
                }}
                aria-label={`choose ${swatch}`}
              />
            ))}
          </div>

          <div className='tool-row'>
            <button
              className={`tool-btn ${!isErasing ? 'selected' : ''}`}
              onClick={() => setIsErasing(false)}
            >
              Pen
            </button>
            <button
              className={`tool-btn ${isErasing ? 'selected' : ''}`}
              onClick={() => setIsErasing(true)}
            >
              Eraser
            </button>
            <label className='brush-control'>
              Brush
              <input
                type='range'
                min='1'
                max='20'
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
              />
            </label>
          </div>

          <canvas
            ref={canvasRef}
            width={560}
            height={560}
            className='doodle-canvas'
          ></canvas>

          <div className='action-row'>
            <button id='clear' className='secondary-action' onClick={clearCanvas}>Clear Canvas</button>
            <button className='primary-action' onClick={sendToBackend}>Generate</button>
          </div>
        </section>

        <section className='panel right-panel'>
          <h2>Almon Result</h2>
          <div className='result-box'>
            {generatedImage ? (
              <img src={generatedImage} alt='Generated Almon' className='result-image' />
            ) : (
              <p>Your generated Almon will appear here.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
