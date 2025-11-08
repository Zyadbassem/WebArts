export default function MacPageHeader({
  setIsShown,
}: {
  setIsShown: Function;
}) {
  function handleClose() {
    setIsShown({
      contact: false,
      projects: false,
      folder: false,
    });
  }
  return (
    <div className="contact-header">
      <div className="close-btn" onClick={handleClose}></div>
      <div className="close-btn" onClick={handleClose}></div>
      <div className="close-btn" onClick={handleClose}></div>
    </div>
  );
}
