import TextReveal from './TextReveal.jsx';
import { EditButton } from './AdminControls.jsx';

export default function OutroSection({ data }) {
  return (
    <footer className="outro-section">
      <TextReveal className="glass-card outro-card">
        <h2 className="outro-title gradient-text">{data.title}</h2>
        <p className="outro-text">{data.text}</p>
        <p className="outro-meta">{data.meta}</p>
        <div className="admin-edit-row">
          <EditButton target={{ type: 'outro' }} label="Modifica footer" />
        </div>
      </TextReveal>
    </footer>
  );
}
