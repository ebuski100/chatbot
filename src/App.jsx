import { useState, useEffect } from "react";
import ChatInput from "./components/ChatInput";
import ChatMessages from "./components/ChatMessages";
import FooterButton from "./components/FooterButton";

function App() {
  const [loading, setLoading] = useState(false);
  const [atBottom, setToBottom] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);

  const [chatMessages, setChatMessages] = useState(() => {
    const savedMessages = localStorage.getItem("chatMessages");

    return savedMessages ? JSON.parse(savedMessages) : [];
  });

  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(chatMessages));
  }, [chatMessages]);
  return (
    <div className="app-cont">
      {!atBottom && (
        <ChatInput
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
          loading={loading}
          setLoading={setLoading}
          atBottom={atBottom}
          setToBottom={setToBottom}
          showClearModal={showClearModal}
          setShowClearModal={setShowClearModal}
        />
      )}
      <ChatMessages
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
        loading={loading}
      />
      {atBottom && (
        <ChatInput
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
          loading={loading}
          setLoading={setLoading}
          atBottom={atBottom}
          setToBottom={setToBottom}
        />
      )}
      {!showClearModal && (
        <FooterButton atBottom={atBottom} setToBottom={setToBottom} />
      )}
    </div>
  );
}

export default App;
