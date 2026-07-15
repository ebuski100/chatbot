import { useState } from "react";

import { Chatbot } from "supersimpledev";
import "./ChatInput.css";
import additionalResponses from "../utils/chatbotResponses";

Chatbot.addResponses(additionalResponses);

const ChatInput = ({
  chatMessages,
  setChatMessages,

  setLoading,
  atBottom,
  setShowClearModal,
  showClearModal,
}) => {
  const [inputText, setInputText] = useState("");

  function saveInputText(e) {
    e.preventDefault();

    setInputText(e.target.value);
  }
  function sendDMessage() {
    if (!inputText.trim()) return;
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
        time: Date.now(),
      },
    ];
    setChatMessages(newChatMessages);
    setInputText("");
    setLoading(true);

    const response = Chatbot.getResponse(inputText);

    setTimeout(() => {
      setChatMessages([
        ...newChatMessages,
        {
          message: response,
          sender: "robot",
          id: crypto.randomUUID(),
          time: Date.now(),
        },
      ]);
      setLoading(false);
    }, 1500);
  }

  function clearChat() {
    setShowClearModal(true);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      sendDMessage();
    }
  }
  return (
    <div className={atBottom ? "go-bottom" : "input-cont"}>
      <input
        type="text"
        value={inputText}
        onChange={saveInputText}
        placeholder="send a message to ChatBot "
        className="chat-input"
        onKeyDown={handleKeyDown}
      />
      <button className="send-button input-buttons" onClick={sendDMessage}>
        send
      </button>
      <button
        disabled={chatMessages.length === 0}
        className="clear-button input-buttons"
        onClick={clearChat}
      >
        clear
      </button>

      {showClearModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Clear Chat?</h3>

            <p>This will permanently remove all messages.</p>

            <div className="modal-buttons">
              <button
                className="cancel-btn"
                onClick={() => setShowClearModal(false)}
              >
                Cancel
              </button>

              <button
                className="delete-btn"
                onClick={() => {
                  setChatMessages([]);
                  localStorage.removeItem("chatMessages");
                  setShowClearModal(false);
                }}
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatInput;
