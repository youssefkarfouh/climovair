// Courbes inspirées de la carte de visite Climovair.
export default function Waves({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <path d="M600 0H330C420 120 470 260 450 400C435 500 380 560 330 600H600Z" fill="#0a1a3a" />
      <path d="M600 0H430C500 140 530 280 505 420C490 510 455 565 420 600H600Z" fill="#143a7a" />
      <path d="M600 60C560 200 560 360 600 520" stroke="#1d6fe0" strokeWidth="26" strokeLinecap="round" />
      <path d="M520 0C585 150 600 300 560 460C545 520 520 565 495 600" stroke="#5aa2f5" strokeWidth="3" opacity=".7" />
      <path d="M470 0C540 160 560 320 520 470C505 530 480 570 455 600" stroke="#5aa2f5" strokeWidth="1.5" opacity=".45" />
    </svg>
  );
}
