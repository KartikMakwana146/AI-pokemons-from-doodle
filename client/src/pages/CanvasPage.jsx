import { useEffect , useRef , useState } from "react";

export default function CanvasPage() {

  const cavnvasRef = useRef(null);

  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(3);
  const [isErasing, setIsErasing] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);

  useEffect(() => {
    const canvas = cavnvasRef.current;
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
    const canvas = cavnvasRef.current;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  const sendToBackend = async () => {
    const canvas = cavnvasRef.current;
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
    setGeneratedImage(data.image_url);
  }
    
  return (
    <div>
      <h1>Draw your own pokemon</h1>

      <input type="color" id="colorPicker" onChange={(e) => setColor(e.target.value)} />
      <input type="range" id="brushSize" min='1' max='20' onChange={(e) => setBrushSize(Number(e.target.value))} />

      <button id="eraser" onClick={() => setIsErasing(true)} >Eraser</button>
      <button id="pen" onClick={() => setIsErasing(false)} >Pen</button>
      <button id="clear" onClick={clearCanvas} >Clear</button>

      <canvas
        ref={cavnvasRef}
        width={500}
        height={500}
        style={{border: "1px solid black"}}
      ></canvas>

      <button onClick={sendToBackend} >Generate Pokemon</button>

      {generatedImage && (
        <div>
          <h2>Your Pokémon:</h2>
          <img src={generatedImage} alt="Generated Pokémon" />
        </div>
      )}
    </div>
  )
}
