import React, { useState } from "react";
import Button from "./Button";

export default function App() {
  const [currentMood, setMood] = useState("./src/neutral-face_1f610.png");
  const heppy = './src/slightly-smiling-face_1f642.png';
  const sad = './src/pensive-face_1f614.png';
  const angry = './src/pouting-face_1f621.png';
  console.log(currentMood);
  
  return (
    <div className="bg-red-200 m-10 p-10 w-100 flex flex-col items-center gap-8 rounded-3xl">
      <p></p>
      <img src={currentMood} alt="" />
      <div>
        <Button
          currentMood={currentMood}
          setMood={setMood}
          text="Happy"
          imageUrl={heppy}
        />
        <Button
          currentMood={currentMood}
          setMood={setMood}
          text="Sad"
          imageUrl={sad}
        />
        <Button
          currentMood={currentMood}
          setMood={setMood}
          text="Angry"
          imageUrl={angry}
        />
      </div>
        <Button
          currentMood={currentMood}
          setMood={setMood}
          text="Reset"
          imageUrl={angry}
        />
    </div>
  );
}
