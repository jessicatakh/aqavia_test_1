import React, { useRef } from "react";
import Media from "./media.jsx";
import "../css/Preview.css";

export default function Preview({
  images, videos, audios,
  setImages, setVideos, setAudios,
  cardColor
}) {
const number=0;
  const img = useRef(null);
  const vid = useRef(null);
  const aud = useRef(null);

  return (
    <div className="preview-wrapper">
      <div className="box" style={{ background: cardColor }}>
        <h2>Images</h2>

 <Media type="image" onUpload={setImages} ref={img} />

        <div className={`grid ${images.length > 3 ? "scroll" : ""}`}>
          {images.map((img, i) => (
            <div key={i} className="card" style={{ background: cardColor }}>
                     <img src={img} className="thumb" alt="" />
            </div>
 ))}

          <div className="card add-card" style={{ background: cardColor }} onClick={() => img.current.click()}>
            <button className="add-btn">+</button>
          </div>
     </div>
      </div>

      <div className="box" style={{ background: cardColor }}>
        <h2>Videos</h2>

        <Media type="video" onUpload={setVideos} ref={vid} />

      
      
        <div className={`grid ${videos.length > 3 ? "scroll" : ""}`}>
          {videos.map((v, i) => (
            <div key={i} className="card" style={{ background: cardColor }}>
              <video src={v} controls className="thumb"></video>
            </div>
          ))}


          <div className="card add-card" style={{ background: cardColor }} onClick={() => vid.current.click()}>
            <button className="add-btn">+</button>
          </div>
        </div>
      </div>

      <div className="box" style={{ background: cardColor }}>
             <h2>Audios</h2>

        <Media type="audio" onUpload={setAudios} ref={aud} />

        <div className={`grid ${audios.length > 3 ? "scroll" : ""}`}>
          {audios.map((a, i) => (
            <div key={i} className="card audio-card" style={{ background: cardColor }}>
              <audio src={a} controls />
            </div>
                  ))}

          <div className="card add-card" style={{ background: cardColor }} onClick={() => aud.current.click()}>
            <button className="add-btn">+</button>
          </div>
        </div>
      </div>

    </div>
  );
}
