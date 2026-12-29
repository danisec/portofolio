import ThumbnailFrame, { LiftOnHover } from './ThumbnailFrame';

const qrRows = [
  '....#.#.....',
  '.....##.....',
  '....##.#....',
  '....#.##....',
  '#.##.#.##.##',
  '.#.##..#.#.#',
  '##..#.##..#.',
  '#.#.##.#.##.',
  '.....#.##..#',
  '....##..#.##',
  '....#.##.#.#',
  '.....#.#.##.',
];

const qrModules = qrRows.flatMap((row, y) =>
  [...row].flatMap((cell, x) => (cell === '#' ? [{ x: x * 12, y: y * 12 }] : [])),
);

const qrCorners = [
  { x: 0, y: 0 },
  { x: 96, y: 0 },
  { x: 0, y: 96 },
];

function AseanThumbnail() {
  return (
    <ThumbnailFrame
      id="asean"
      alt="Illustration of ASEAN Youth Carbon Bank: a card with 175 points beside an event ticket with a QR code worth 30 points"
      background="#1d4a39"
    >
      <path d="M-60 440C-40 190 170 10 480-40 470 230 270 430-60 440Z" fill="#275f49" />
      <path d="M-60 440C90 300 230 170 480-40" fill="none" stroke="#1d4a39" strokeWidth="5" />

      <g filter="url(#asean-shadow)" transform="rotate(-8 230 210)" fill="#1d4a39">
        <rect x="56" y="96" width="356" height="222" rx="28" fill="#e4f2bd" />
        <path d="M340 160c0-24 16-38 46-40 0 28-16 42-46 40Zm0 0-10 12" />
        <text x="88" y="146" fontSize="23" fontWeight="600">
          Points balance
        </text>
        <text x="83" y="240" fontSize="100" fontWeight="700" letterSpacing="-5">
          175
        </text>
        <rect x="88" y="272" width="250" height="14" rx="7" fillOpacity="0.16" />
        <rect x="88" y="272" width="56" height="14" rx="7" />
      </g>

      <LiftOnHover>
        <g filter="url(#asean-shadow)" transform="rotate(7 488 200)">
          <path
            d="M409 46H566a24 24 0 0 1 24 24V232a14 14 0 0 0 0 28V330a24 24 0 0 1-24 24H409a24 24 0 0 1-24-24V260a14 14 0 0 0 0-28V70a24 24 0 0 1 24-24Z"
            fill="#fff"
          />
          <g transform="translate(415.5 74)" fill="#12291f">
            {qrModules.map(({ x, y }) => (
              // Slightly over 12 wide, so no light seams show between neighbours once rotated.
              <rect key={`${x}-${y}`} x={x} y={y} width="12.6" height="12.6" />
            ))}
            {qrCorners.map(({ x, y }) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
                <rect
                  x="4"
                  y="4"
                  width="40"
                  height="40"
                  rx="8"
                  fill="none"
                  stroke="#12291f"
                  strokeWidth="8"
                />
                <rect x="16" y="16" width="16" height="16" rx="3" />
              </g>
            ))}
          </g>
          <path d="M410 246H566" stroke="#b9c8bf" strokeWidth="3" strokeDasharray="8 8" />
          <text x="487.5" y="314" fontSize="29" fontWeight="700" textAnchor="middle" fill="#1d4a39">
            +30 points
          </text>
        </g>
      </LiftOnHover>
    </ThumbnailFrame>
  );
}

export default AseanThumbnail;
