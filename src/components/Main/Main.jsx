import React, { useContext } from 'react';
import './Main.css';
import { assets } from '../../assets/assets';
import { Context } from '../../context/Context';

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input
  } = useContext(Context);

  return (
    <div className="main">
      <div className="nav">
        <p>Prajwal M P</p>
        <img src={assets.user_icon} alt="image" />
      </div>

      <div className="main-container">
        {!showResult?
        <>
         <div className="greet">
          <p><span>Hello, dev.</span></p>
          <p>How can I help you today?</p>
        </div>

        <div className="cards">
          <div className="card">
            <p>How to use this AI
</p><p style={{fontSize:"15px",marginTop:'10px',color:"green"}}>"Hi! I can help you with coding, writing, or learning. Try asking me about React.js, Git, or time management tips."
</p>
            <img src={assets.compass_icon} alt="" />
          </div>
          <div className="card">
             <p>How to use this AI
</p><p style={{fontSize:"15px",marginTop:'10px',color:"green"}}>"Hi! I can help you with coding, writing, or learning. Try asking me about React.js, Git, or time management tips."
</p>
            <img src={assets.message_icon} alt="" />
          </div>
          <div className="card">
            <p>How to use this AI
</p><p style={{fontSize:"15px",marginTop:'10px',color:"green"}}>"Hi! I can help you with coding, writing, or learning. Try asking me about React.js, Git, or time management tips."
</p>
            <img src={assets.bulb_icon} alt="" />
          </div>
          <div className="card">
            <p style={{color:"red",fontSize:"30px"}}>the website is design by the Prajwal</p>
            <img src={assets.code_icon} alt="" />
          </div>
        </div>

        </>
        :<div className='result'>
          <div className="result-title">
            <img src={assets.user_icon}alt=''/>
            <p>{recentPrompt}</p>
          </div>
          <div className="result-data">
            <img src={assets.gemini_icon} alt=''/>
            {loading?
            <div className='loader'>
              <hr />
              <hr />
              <hr />
            </div>:  <p dangerouslySetInnerHTML={{__html:resultData}}></p>}
          
          </div>
          </div>
          }
       

        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input || ""}
              type="text"
              placeholder="Enter the prompt here"
            />
            <div>
              <img src={assets.gallery_icon} alt="" />
              <img src={assets.mic_icon} alt="" />
              <img
                onClick={() => onSent(input)}
                src={assets.send_icon}
                alt=""
              />
            </div>
          </div>
          <p className="bottom-info">
            Hi! Ask the AI tool anything.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
