import ThumbnailFrame, { LiftOnHover } from './ThumbnailFrame';

const unit = 55;
const gap = 0.35;
const height = 0.6;
const columns = 4;
const rows = 3;

// Isometric projection: x runs down to the right, y down to the left, z up.
function project(x: number, y: number, z: number) {
  return {
    left: 288 + (x - y) * unit * Math.cos(Math.PI / 6),
    top: 72 + ((x + y) / 2 - z) * unit,
  };
}

function point(x: number, y: number, z: number) {
  const { left, top } = project(x, y, z);
  return `${left.toFixed(1)},${top.toFixed(1)}`;
}

interface BlockProps {
  x: number;
  y: number;
  z: number;
  wide: number;
  deep: number;
  tall: number;
  colors: { top: string; left: string; right: string };
}

function Block({ x, y, z, wide, deep, tall, colors }: BlockProps) {
  const farX = x + wide;
  const farY = y + deep;
  const top = z + tall;
  const faces = [
    {
      color: colors.left,
      points: [
        point(x, farY, top),
        point(farX, farY, top),
        point(farX, farY, z),
        point(x, farY, z),
      ],
    },
    {
      color: colors.right,
      points: [
        point(farX, y, top),
        point(farX, farY, top),
        point(farX, farY, z),
        point(farX, y, z),
      ],
    },
    {
      color: colors.top,
      points: [point(x, y, top), point(farX, y, top), point(farX, farY, top), point(x, farY, top)],
    },
  ];

  return faces.map(({ color, points }) => (
    <polygon
      key={color}
      points={points.join(' ')}
      fill={color}
      stroke={color}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  ));
}

// Eleven blocks on a twelve-slot board. The last one is switched off and the front slot stays free.
const systems = Array.from({ length: 11 }, (_, index) => ({
  x: gap + (index % columns) * (1 + gap),
  y: gap + Math.floor(index / columns) * (1 + gap),
  running: index < 10,
}));

function HomeLabThumbnail() {
  return (
    <ThumbnailFrame
      id="home-lab"
      alt="Illustration of the home lab: eleven blocks on one server, with one switched off"
      background="#121826"
    >
      <Block
        x={0}
        y={0}
        z={-0.35}
        wide={columns + (columns + 1) * gap}
        deep={rows + (rows + 1) * gap}
        tall={0.35}
        colors={{ top: '#2b3750', left: '#1d2639', right: '#172033' }}
      />

      {systems.map(({ x, y, running }) => {
        const light = project(x + 0.5, y + 0.5, height);
        const center = { cx: light.left.toFixed(1), cy: light.top.toFixed(1) };

        return (
          <g key={`${x}-${y}`}>
            <Block
              x={x}
              y={y}
              z={0}
              wide={1}
              deep={1}
              tall={height}
              colors={
                running
                  ? { top: '#8fb8ff', left: '#3f74e8', right: '#2856c4' }
                  : { top: '#8792aa', left: '#5a657d', right: '#465067' }
              }
            />
            <ellipse {...center} rx="12" ry="7" fill={running ? '#0f2f22' : '#2f384b'} />
            {running && <ellipse {...center} rx="7.5" ry="4.5" fill="#4df0a0" />}
          </g>
        );
      })}

      <LiftOnHover>
        <g filter="url(#home-lab-shadow)">
          <rect x="452" y="314" width="160" height="56" rx="28" fill="#fff" />
          <text x="532" y="350" fontSize="23" fontWeight="700" textAnchor="middle" fill="#121826">
            11 systems
          </text>
        </g>
      </LiftOnHover>
    </ThumbnailFrame>
  );
}

export default HomeLabThumbnail;
