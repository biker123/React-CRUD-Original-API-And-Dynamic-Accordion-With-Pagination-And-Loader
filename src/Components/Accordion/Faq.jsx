import React from "react";

export default function Faq({ curElem, onToggle, isActive }) {
  const { id, question, answer } = curElem;
  return (
    <>
      <div className="questions-div">
        <p>{question}</p>
        <button onClick={onToggle} className={isActive ? "active-btn" : "inactive-btn"}>{!isActive ? "Show" : "Hide"}</button>
      </div>
      <p className={isActive ? "active-ans-text" : ""}>{isActive && answer}</p>
    </>
  );
}
