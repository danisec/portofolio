import ThumbnailFrame, { CheckMark, LiftOnHover } from './ThumbnailFrame';

function KinerjaPlusThumbnail() {
  return (
    <ThumbnailFrame
      id="kinerjaplus"
      alt="Illustration of KinerjaPlus: scores from the teacher, peers and supervisor meet in one result of 88.4, with a consistency check passed"
      background="#ffc79f"
    >
      <circle cx="215" cy="142" r="124" fill="#3a35b8" />
      <circle cx="375" cy="142" r="124" fill="#f0592f" fillOpacity="0.92" />
      <circle cx="295" cy="272" r="124" fill="#fff3d6" fillOpacity="0.92" />

      <g fontSize="25" fontWeight="600" textAnchor="middle">
        <text x="172" y="118" fill="#fff">
          Teacher
        </text>
        <text x="420" y="118" fill="#2b0d04">
          Peers
        </text>
        <text x="295" y="342" fill="#2b1a0d">
          Supervisor
        </text>
      </g>

      <g filter="url(#kinerjaplus-shadow)">
        <circle cx="295" cy="188" r="66" fill="#fff" />
        <text
          x="295"
          y="205"
          fontSize="48"
          fontWeight="700"
          letterSpacing="-2"
          textAnchor="middle"
          fill="#1d1a5e"
        >
          88.4
        </text>
      </g>

      <LiftOnHover>
        <g filter="url(#kinerjaplus-shadow)" transform="rotate(-5 510 300)">
          <rect x="406" y="246" width="206" height="106" rx="24" fill="#fff" />
          <text x="430" y="286" fontSize="21" fontWeight="500" fill="#4b4a63">
            Consistency
          </text>
          <text x="430" y="328" fontSize="35" fontWeight="700" fill="#1d1a5e">
            0.025
          </text>
          <circle cx="571" cy="315" r="21" fill="#1c8a55" />
          <CheckMark x={571} y={315} color="#fff" />
        </g>
      </LiftOnHover>
    </ThumbnailFrame>
  );
}

export default KinerjaPlusThumbnail;
