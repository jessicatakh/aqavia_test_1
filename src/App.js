import { useState } from "react";
import Preview from "./methods/preview.jsx";
import Buttons from "./methods/buttuns.jsx";
import "./css/Preview.css"
import "./App.css"

function App() {
  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);


  const [audios, setAudios] = useState([]);


  const [Color, setColor] = useState("#6f5ad8");

  return (

<div className="page-wrapper">
  <div className="main-panel">
    <h1>colors </h1>
       <Buttons onColorChange={setColor} />
            <Preview
        images={images}
          videos={videos}
        audios={audios}
        setImages={setImages}
        setVideos={setVideos}

        // setImages={setImage}
          // 
        setAudios={setAudios}
           cardColor={Color}
      />
      </div>
    </div>
  
  );
}

export default App;
