import { useDeviceVisits } from '../hooks/useDeviceVisits.js';
import './DeviceCounter.css';

const DeviceCounter = () => {
  const { count, loading } = useDeviceVisits();

  if (count === null && !loading) return null;

  const label =
    count === null ? '—' : `${count.toLocaleString()} ${count === 1 ? 'device' : 'devices'}`;

  return (
    <div
      className="device-counter"
      aria-label={count === null ? 'Loading device visits' : `${label} visited`}
      title="Unique devices that have visited this ID Maker"
    >
      <span className="device-counter-dot" aria-hidden="true" />
      <svg
        className="device-counter-icon"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <rect x="2.5" y="3.5" width="11" height="9" rx="1.5" />
        <path d="M5.5 15.5h5" strokeLinecap="round" />
        <rect x="13" y="7.5" width="4.5" height="8" rx="1" fill="#191a1a" />
      </svg>
      <span className="device-counter-text">{label}</span>
    </div>
  );
};

export default DeviceCounter;
