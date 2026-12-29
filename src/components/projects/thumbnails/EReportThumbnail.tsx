import ThumbnailFrame, { CheckMark, LiftOnHover } from './ThumbnailFrame';

const grades = [
  { subject: 'Religion', score: 88 },
  { subject: 'Indonesian', score: 84 },
  { subject: 'Math', score: 88 },
  { subject: 'Science', score: 90 },
  { subject: 'Social', score: 86 },
];

const page = { x: 110, y: 44, width: 300, height: 424, rx: 14 };

function EReportThumbnail() {
  return (
    <ThumbnailFrame
      id="e-report"
      alt="Illustration of E-Report Erenos: a stack of A4 report cards, the front one listing scores and marked ready to print"
      background="#2a22c4"
    >
      <circle cx="300" cy="250" r="250" fill="#3830dc" />
      <rect {...page} fill="#8f8af2" transform="rotate(-13 260 420)" />
      <rect {...page} fill="#c6c3fb" transform="rotate(-5 260 420)" />

      <g
        filter="url(#e-report-shadow)"
        transform="translate(-12 0) rotate(4 260 420)"
        fill="#16134f"
      >
        <rect {...page} fill="#fff" />
        <path d="M138 76h36v24c0 12-8 18-18 23-10-5-18-11-18-23Z" fill="#2a22c4" />
        <text x="190" y="108" fontSize="29" fontWeight="700">
          Report card
        </text>
        {grades.map(({ subject, score }, index) => (
          <g key={subject} transform={`translate(0 ${144 + index * 52})`} fontSize="24">
            <path d="M138 0H382" stroke="#d9d8ef" strokeWidth="2" />
            <text x="138" y="35">
              {subject}
            </text>
            <text x="382" y="35" fontWeight="700" textAnchor="end">
              {score}
            </text>
          </g>
        ))}
      </g>

      <LiftOnHover>
        <g filter="url(#e-report-shadow)" transform="rotate(-6 480 300)">
          <rect x="392" y="262" width="230" height="64" rx="32" fill="#ffd34d" />
          <circle cx="424" cy="294" r="20" fill="#16134f" />
          <CheckMark x={424} y={294} color="#ffd34d" />
          <text x="454" y="302" fontSize="23" fontWeight="700" fill="#16134f">
            Ready to print
          </text>
        </g>
      </LiftOnHover>
    </ThumbnailFrame>
  );
}

export default EReportThumbnail;
