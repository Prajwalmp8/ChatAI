// Context.jsx

import { createContext, useState } from "react";
import runChat from "../config/Gemini"; // This function interacts with the Gemini API

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompt] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  // Function to delay displaying characters
  const delayPara = (index, nextChar) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextChar);
    }, 75 * index);
  };

  const newChat =()=>{
    setLoading(false)
   
      setResultData(false);
    
  }

  const onSent = async (prompt) => {
    setResultData("");
    setLoading(true);
    setShowResult(true);

    setPrevPrompt((prev) => [...prev, prompt]);
    setRecentPrompt(prompt);

    try {
      const result = await runChat(prompt); // Await result from API

      // Example transformation logic – adjust based on actual response format
      let responseText = result.split("***").map((part, index) => {
        if (index === 0 || index % 2 === 1) {
          return part;
        } else {
          return `<b>${part}</b><br>`;
        }
      }).join("");

      responseText = responseText.split("*").join("<br>");

      // Animate the result text character by character
      const chars = responseText.split("");
      chars.forEach((char, index) => {
        delayPara(index, char);
      });
    } catch (error) {
      console.error("Error in runChat:", error);

      // Check if the error is due to quota exceeded
      if (
        error.message &&
        error.message.includes("You exceeded your current quota")
      ) {
        setResultData(
          "You have exceeded your API request quota for today. Please try again later or upgrade your plan."
        );
      } else {
        setResultData("An unexpected error occurred. Please try again.");
      }
    }

    setLoading(false);
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompt,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
