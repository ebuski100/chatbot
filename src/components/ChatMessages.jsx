import { useRef, useEffect } from "react";
import "./ChatMessages.css";

import dayjs from "supersimpledev/dayjs";

function ChatMessages({ chatMessages, loading }) {
  const bottomRef = useRef(null);

  // const time = dayjs().valueOf();

  function ChatMessage({ message, sender, time }) {
    return (
      <div className={`chatM ${sender === "user" && "userMessage"}`}>
        {sender === "robot" && <img src="robot.png" width="50" alt="" />}
        <div className="message">
          <p>{message}</p>
          <p className="msgTime">{dayjs(time).format("h:mm A")}</p>
        </div>
        {sender === "user" && (
          <img src="profile-1.jpg" className="userProfile" />
        )}
      </div>
    );
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chatMessages]);

  {
    if (chatMessages.length === 0) {
      return (
        <div className="chatBox">
          <p className="welcomeMsg">
            welcome to the chatBot project! send a message using the textbox
            below
          </p>
        </div>
      );
    }
  }
  return (
    <div className="chatBox">
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            key={chatMessage.id}
            message={chatMessage.message}
            sender={chatMessage.sender}
            time={chatMessage.time}
          />
        );
      })}

      {loading && (
        <div className="chatM">
          <img src="robot.png" width="50" alt="" />
          <div className="typing">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      )}

      <div ref={bottomRef}></div>
    </div>
  );
}

export default ChatMessages;
