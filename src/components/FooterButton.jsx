import "./FooterButton.css";
function FooterButton({ atBottom, setToBottom }) {
  function moveInputBox() {
    setToBottom(!atBottom);
    console.log(atBottom);
  }
  return (
    <div className="footerBtn">
      <p onClick={moveInputBox} className="footerText">
        Move textbox to {!atBottom ? "bottom" : "Top"}
      </p>
    </div>
  );
}

export default FooterButton;
