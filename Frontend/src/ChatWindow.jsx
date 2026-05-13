// import Chat from "./Chat.jsx";
import "./ChatWindow.css";
import { useContext, useState } from "react";
import { MyContext } from "./MyContext.jsx";
import { v1 as uuidv1 } from "uuid";

function ChatWindow() {
  const { prompt, setPrompt, user, handleLogout } = useContext(MyContext); // ✅ added user, handleLogout

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newChat, setNewChat] = useState(true);
  const [currThreadId] = useState(uuidv1());
  const [isOpen, setIsOpen] = useState(false); // ✅ dropdown toggle

  const getReply = async () => {
    if (!prompt.trim()) return;

    const userMessage = prompt;

    setMessages(prev => [...prev, { role: "user", text: userMessage }]);
    setLoading(true);
    setNewChat(false);
    setPrompt("");

    const token = localStorage.getItem("token"); // ✅ get token

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}` // ✅ send token
      },
      body: JSON.stringify({
        message: userMessage,
        threadId: currThreadId
      })
    };

    try {
      const response = await fetch("http://localhost:8080/api/chat", options);
      const res = await response.json();
      console.log(res);

      if (res.reply) {
        setMessages(prev => [...prev, { role: "bot", text: res.reply }]);
      } else {
        setMessages(prev => [...prev, { role: "bot", text: "Sorry, something went wrong." }]);
      }

    } catch (err) {
      console.log(err);
      setMessages(prev => [...prev, { role: "bot", text: "Network error. Is backend running?" }]);
    }

    setLoading(false);
  };

  return (
    <div className="chatWindow">

      {/* Navbar */}
      <div className="navbar">
        <span>Apnai <i className="fa-solid fa-chevron-down"></i></span>
        <div className="userIconDiv" onClick={() => setIsOpen(!isOpen)}>
          <span className="userIcon">
            <i className="fa-solid fa-user"></i>
          </span>
          <span className="userName">{user?.name}</span> {/* ✅ show username */}
        </div>
      </div>

      {/* ✅ Dropdown menu */}
      {isOpen && (
        <div className="dropDown">
          <div className="dropDownItem">
            <i className="fa-solid fa-user"></i> {user?.email}
          </div>
          <div className="dropDownItem" onClick={handleLogout}> {/* ✅ logout */}
            <i className="fa-solid fa-arrow-right-from-bracket"></i> Log out
          </div>
        </div>
      )}

      {/* New chat screen */}
      {newChat && <h1 className="newChatMsg">Start a New Chat!</h1>}

      {/* 💬 Chat Bubbles */}
      <div className="chatBox">
        {messages.map((msg, index) => (
          <div key={index} className={`bubble ${msg.role}`}>
            {msg.text}
          </div>
        ))}

        {/* Thinking animation */}
        {loading && (
          <div className="bubble bot">
            Thinking<span className="dots">...</span>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="chatInput">
        <div className="inputBox">
          <input
            placeholder="Ask anything"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" ? getReply() : null}
          />
          <div id="submit" onClick={getReply}>
            <i className="fa-solid fa-paper-plane"></i>
          </div>
        </div>
        <p className="info">
          Apnai can make mistakes. Check important info.
        </p>
      </div>

    </div>
  );
}

export default ChatWindow;