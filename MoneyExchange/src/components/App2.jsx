import React from "react";
import { useState } from "react";
import "./App2.css";
function App2() {
  const [isPlaying , setIsPlaying] = useState(true);
  const handlePlay = () => {
    setIsPlaying(true);
  };
  const handlePause = () => {
    setIsPlaying(false);
  };
  const handleMe = ()=>{
    {alert("fuck you")}
  }
  return (
    <>
      <div className="container h-50 w-200 bg-red-200 relative">
        <div
          className={"box h-8 w-8 rounded-3xl bg-black absolute bottom-0"}
          style={{ animationPlayState: isPlaying ? "running" : "paused" }}
        ></div>
      </div>
      <div className="btnContainer flex justify-center">
        <div className="btn mt-2 flex justify-center bg-amber-100 rounded-4xl p-5 w-80 ">
          <button onClick={handlePlay} className="bg-white m-1.5  p-4 hover:bg-pink-300  duration-1000">
            play
          </button>
          <button onClick={handlePause} className="bg-white m-1.5  p-4 hover:bg-purple-400  duration-1000">
            pause
          </button>
          <button onClick={handleMe} className="bg-white m-1.5 p-4 hover:bg-blue-300 duration-1000">
            click me
          </button>
        </div>
      </div>
    </>
  );
}

export default App2;
