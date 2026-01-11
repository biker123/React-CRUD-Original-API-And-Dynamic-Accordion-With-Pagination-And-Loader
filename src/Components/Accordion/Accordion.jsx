import React, { useEffect, useState } from "react";
import FaqData from "../../FAQDataJson/FaqData.json";
import Faq from "./Faq";
import "./Accordion.css";

export default function Accordion() {
  const [queAnsData, setQueAnsData] = useState([]);
  const [activeShowHide, setActiveShowHide] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    setQueAnsData(FaqData);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loader-wrap">
        <div className="loader-spinner"></div>
        <p className="loading-cmn-text">Loading Please Wait...</p>
      </div>
    );
  }

  // show hide btn //
  const handleShowAns = (paraid) => {
    setActiveShowHide((prevId) => (prevId === paraid ? false : paraid));
  };

  return (
    <ul className="accordion-all-main-sec">
      {queAnsData.map((curElem) => {
        return (
          <li key={curElem.id}>
            <Faq
              curElem={curElem}
              onToggle={() => handleShowAns(curElem.id)}
              isActive={activeShowHide === curElem.id}
            />
          </li>
        );
      })}
    </ul>
  );
}
