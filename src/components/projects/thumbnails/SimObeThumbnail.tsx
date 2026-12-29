import ThumbnailFrame, { LiftOnHover } from './ThumbnailFrame';

// null is a course that does not feed that outcome.
const scores = [
  [83, null, 78, 82, null, 86, 80, 84],
  [null, 82, 85, null, 79, 83, null, 81],
  [81, 78, null, 88, 84, null, 82, 86],
  [86, null, 82, null, 88, 80, 78, null],
  [null, 84, 79, 83, null, 82, 86, 79],
  [80, 82, null, 85, 78, null, 83, 88],
];

const step = { x: 118, y: 88 };

function shade(score: number | null) {
  if (score === null) return '#cfc5ff';
  if (score >= 85) return '#6d4be8';
  if (score >= 82) return '#9379f2';
  return '#b3a0f8';
}

function SimObeThumbnail() {
  return (
    <ThumbnailFrame
      id="sim-obe"
      alt="Illustration of SIM-OBE: a grid of course scores where darker cells are higher, with one outcome scored 88 in front"
      background="#dfd8ff"
    >
      <g transform="rotate(-12 320 200)">
        {scores.map((row, y) =>
          row.map((score, x) => (
            <g key={`${x}-${y}`} transform={`translate(${-146 + x * step.x} ${-60 + y * step.y})`}>
              <rect width="106" height="76" rx="16" fill={shade(score)} />
              {score !== null && (
                <text
                  x="53"
                  y="48"
                  fontSize="28"
                  fontWeight="600"
                  textAnchor="middle"
                  fill={score >= 85 ? '#fff' : '#22124f'}
                >
                  {score}
                </text>
              )}
            </g>
          )),
        )}
      </g>

      <LiftOnHover>
        <g filter="url(#sim-obe-shadow)" transform="rotate(-12 320 200)">
          <rect x="200" y="106" width="240" height="184" rx="30" fill="#fff" />
          <text x="230" y="153" fontSize="24" fontWeight="600" fill="#5a4b8a">
            Outcome 3
          </text>
          <text x="225" y="234" fontSize="84" fontWeight="700" letterSpacing="-4" fill="#22124f">
            88
          </text>
          <rect x="230" y="254" width="180" height="12" rx="6" fill="#dfd8ff" />
          <rect x="230" y="254" width="158" height="12" rx="6" fill="#6d4be8" />
        </g>
      </LiftOnHover>
    </ThumbnailFrame>
  );
}

export default SimObeThumbnail;
