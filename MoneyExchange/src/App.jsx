import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [isRed, setIsRed] = useState(false); // Start with red initially

  // useEffect(() => {
  //   const intervalId = setInterval(() => {
      // setIsRed((prevIsRed) => !prevIsRed); // Toggle the color state
    // }, 1000); // Change color every 1000 milliseconds (1 second)

    // Cleanup function to clear the interval when the component unmounts
  //   return () => clearInterval(intervalId);
  // }, []); // Empty dependency array means this effect runs only once after the initial render
  useEffect(() => {
    const iid = setInterval(() => {
      setIsRed((prev)=> !prev)
    }, 1000);
  
    return () => {
      clearInterval(iid);
    }
  }, [])
  
  return (
    <>
      <h1 className=" m-2 text-green-200">custom counter</h1>
      <button
        id="btn"
        onClick={() => {
          setCount(count + 1);
          // setIsRed((prev)=> !prev)
        }}
        style={{
          backgroundColor: isRed ? "red" : "blue",
        }}
      >
        the count is: {count}
      </button>
    </>
  );
}

export default App;
