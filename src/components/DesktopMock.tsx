// A looping, CSS-only sketch of WispOS Desktop for the featured card:
// you ask, the orb works, and the mail draft writes itself in front of you.
export default function DesktopMock() {
  return (
    <div className="dmock" aria-hidden="true">
      <div className="dmock-bar">
        <span className="dmock-orb-sm" />
        <span className="dmock-bar-item">Wisper</span>
        <span className="dmock-bar-item dim">Mail</span>
        <span className="dmock-bar-item dim">Calendar</span>
        <span className="dmock-bar-clock">9:41</span>
      </div>

      <div className="dmock-stage">
        <div className="dmock-window">
          <div className="dmock-window-head">
            <span className="dmock-light" style={{ background: '#FF5F57' }} />
            <span className="dmock-light" style={{ background: '#FFBD2E' }} />
            <span className="dmock-light" style={{ background: '#28CA41' }} />
            <span className="dmock-window-title">New message</span>
          </div>
          <div className="dmock-field">
            <span>To</span>
            <i className="dmock-line dl1" style={{ width: '38%' }} />
          </div>
          <div className="dmock-field">
            <span>Subject</span>
            <i className="dmock-line dl2" style={{ width: '56%' }} />
          </div>
          <div className="dmock-body">
            <i className="dmock-line dl3" style={{ width: '92%' }} />
            <i className="dmock-line dl4" style={{ width: '84%' }} />
            <i className="dmock-line dl5" style={{ width: '88%' }} />
            <i className="dmock-line dl6" style={{ width: '46%' }} />
          </div>
          <span className="dmock-send">Send</span>
        </div>

        <div className="dmock-orb">
          <span className="dmock-orb-core" />
          <span className="dmock-orb-ring" />
        </div>
      </div>

      <div className="dmock-ask">
        <span className="dmock-ask-text">Draft a reply to Sam about Friday</span>
        <span className="dmock-pill">
          <span className="dmock-pill-dot" />
          <span className="dmock-pill-a">Reading the thread</span>
          <span className="dmock-pill-b">Writing in Mail</span>
          <span className="dmock-pill-c">Draft ready</span>
        </span>
      </div>
    </div>
  );
}
