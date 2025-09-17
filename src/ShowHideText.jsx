import { useState } from "react";

export default function ShowHideText() {
  const [isVisible, setVisible] = useState(true);
  const handleToggle = () => {
    setVisible((visible) => !visible);
  };
  return (
    <div>
      <h1>Learning React .... </h1>
      {isVisible && (
        <p style={{ fontSize: "1.2rem" }}>Hello, React Learner! 🎉</p>
      )}
      <button onClick={handleToggle}>
        {" "}
        {isVisible ? "Hide Text" : "Show Text"}
      </button>
    </div>
  );
}
