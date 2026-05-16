import type { DemoFlowId } from "../../content/siteContent";

type DemoFlowPreviewProps = {
  flowId: DemoFlowId;
};

function MoodFlow() {
  return (
    <div className="mini-flow-visual mood-mini" aria-label="Mood check-in preview">
      <div className="mini-flow-top">
        <span>Today</span>
        <strong>Calm</strong>
      </div>
      <div className="mini-mood-row">
        <span>😌</span>
        <div>
          <p>How are you feeling?</p>
          <small>Supported</small>
        </div>
      </div>
      <div className="mini-slider-clean">
        <i />
      </div>
      <div className="mini-saved">Saved</div>
    </div>
  );
}

function ScreeningFlow() {
  return (
    <div className="mini-flow-visual screening-mini" aria-label="Wellbeing screening preview">
      <div className="mini-flow-top">
        <span>Wellbeing</span>
        <strong>6/10</strong>
      </div>
      <div className="mini-progress-clean">
        <i />
      </div>
      <div className="mini-question-card">
        <small>Private reflection</small>
        <p>I have felt able to reach for support.</p>
      </div>
      <div className="mini-result-card">Support pathway ready</div>
    </div>
  );
}

function CommunityFlow() {
  return (
    <div className="mini-flow-visual community-mini" aria-label="Soft Room community preview">
      <div className="mini-flow-top">
        <span>Soft Room</span>
        <strong>Anonymous</strong>
      </div>
      <div className="mini-post-bubble">
        <small>Anonymous mother</small>
        <p>Night feeds feel heavy this week.</p>
      </div>
      <div className="mini-reaction-row">
        <span>I feel this</span>
        <span>Sending love</span>
        <span>You are not alone</span>
      </div>
    </div>
  );
}

function MentorFlow() {
  return (
    <div className="mini-flow-visual mentor-mini" aria-label="Mentor matching preview">
      <div className="mini-flow-top">
        <span>Mentor</span>
        <strong>92% fit</strong>
      </div>
      <div className="mini-mentor-card">
        <div className="mini-avatar">M</div>
        <div>
          <p>Mei</p>
          <small>Experienced mother</small>
        </div>
      </div>
      <button className="mini-action" type="button">Request support</button>
    </div>
  );
}

function NearbyFlow() {
  return (
    <div className="mini-flow-visual nearby-mini" aria-label="Nearby support preview">
      <div className="mini-flow-top">
        <span>Nearby</span>
        <strong>Sun</strong>
      </div>
      <div className="mini-event-card">
        <small>10:30 AM · Botanic Gardens</small>
        <p>Gentle mothers circle</p>
      </div>
      <div className="mini-saved">RSVP confirmed</div>
    </div>
  );
}

export function DemoFlowPreview({ flowId }: DemoFlowPreviewProps) {
  const flow = {
    mood: <MoodFlow />,
    screening: <ScreeningFlow />,
    community: <CommunityFlow />,
    mentor: <MentorFlow />,
    nearby: <NearbyFlow />,
  }[flowId];

  return flow;
}
