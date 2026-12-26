
import { useState } from "react";
import "./App.css";

export default function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    { role: string; text: string }[]
  >([]);

  const suggestions = [
    "Help me solve a problem",
    "Write a professional email",
    "Explain something simply",
    "Generate creative ideas",
    "Help with coding",
    "Improve my career"
  ];

  function sendMessage(text = message) {
    if (!text.trim()) return;

    setMessages((old) => [
      ...old,
      { role: "user", text }
    ]);
    setMessage("");
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">B</div>
          <div>
            <h2>BIDU AI</h2>
            <small>Apun ka style, duniya ka knowledge!</small>
          </div>
        </div>

        <button className="new-chat" onClick={() => setMessages([])}>
          + New Chat
        </button>

        <div className="menu-title">YOUR WORKSPACE</div>
        <div className="menu-item">◉ Explore AI</div>
        <div className="menu-item">◷ Chat History</div>
        <div className="menu-item">✧ Image Studio</div>
        <div className="menu-item">▤ Documents</div>
        <div className="menu-item">⌘ Coding Assistant</div>
        <div className="menu-item">♡ Emotional Support</div>

        <div className="sidebar-bottom">
          <div className="online-dot"></div>
          BIDU AI is ready
          <p>Version 1.0 · Made in India 🇮🇳</p>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="mobile-brand">BIDU AI</div>
          <span className="model">✦ BIDU Assistant</span>
          <button className="upgrade">Pro ✧</button>
        </header>

        <section className="content">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-icon">B</div>
              <div className="eyebrow">YOUR SMART AI PARTNER</div>
              <h1>Arre bhidu, <span>kya karna hai?</span></h1>
              <p className="intro">
                Apun hai na! Ask anything, solve problems,
                create something amazing and make life easier.
              </p>

              <div className="suggestions">
                {suggestions.map((item) => (
                  <button key={item} onClick={() => sendMessage(item)}>
                    <span>✦</span> {item}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="chat">
              {messages.map((m, i) => (
                <div className={`message ${m.role}`} key={i}>
                  <strong>{m.role === "user" ? "You" : "BIDU AI"}</strong>
                  <p>{m.text}</p>
                </div>
              ))}
              <div className="notice">
                Demo interface: AI response engine will be connected next.
              </div>
            </div>
          )}
        </section>

        <div className="composer-wrap">
          <div className="composer">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ask BIDU anything... Apun sun raha hai!"
              rows={2}
            />
            <div className="composer-bottom">
              <span>✧ Smart AI · Always curious</span>
              <button onClick={() => sendMessage()}>↑</button>
            </div>
          </div>
          <p className="disclaimer">
            BIDU AI can make mistakes. Verify important information.
          </p>
        </div>
      </main>
    </div>
  );
}
