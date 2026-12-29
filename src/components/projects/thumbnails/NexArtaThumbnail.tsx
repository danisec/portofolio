import ThumbnailFrame, { CheckMark, LiftOnHover } from './ThumbnailFrame';

const lines = [
  { item: 'Soto ayam', price: '25.000' },
  { item: 'Nasi putih x2', price: '12.000' },
  { item: 'Es teh x2', price: '16.000' },
  { item: 'Kopi susu', price: '18.000' },
];

function NexArtaThumbnail() {
  return (
    <ThumbnailFrame
      id="nexarta"
      alt="Illustration of NexArta: a paper receipt for 71.000 rupiah becomes a transaction under Food and Dining"
      background="#bdeee3"
    >
      <circle cx="530" cy="70" r="210" fill="#a2e3d5" />

      <g
        filter="url(#nexarta-shadow)"
        transform="translate(-22 0) rotate(-7 190 200)"
        fill="#12302c"
      >
        <path
          d="M70 48a16 16 0 0 1 16-16H294a16 16 0 0 1 16 16V372l-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14Z"
          fill="#fff"
        />
        <text x="190" y="82" fontSize="27" fontWeight="700" textAnchor="middle">
          Warung Rasa
        </text>
        <path d="M90 106H290M90 262H290" stroke="#a9c4bf" strokeWidth="3" strokeDasharray="8 8" />
        {lines.map(({ item, price }, index) => (
          <g key={item} fontSize="20">
            <text x="90" y={142 + index * 34}>
              {item}
            </text>
            <text x="292" y={142 + index * 34} textAnchor="end">
              {price}
            </text>
          </g>
        ))}
        <g fontSize="27" fontWeight="700">
          <text x="90" y="306">
            Total
          </text>
          <text x="292" y="306" textAnchor="end">
            71.000
          </text>
        </g>
      </g>

      <LiftOnHover>
        <g filter="url(#nexarta-shadow)" transform="rotate(4 450 230)">
          <rect x="318" y="140" width="296" height="190" rx="28" fill="#0d5f57" />
          <circle cx="370" cy="192" r="28" fill="#bdeee3" />
          <path
            d="M354 191H386a16 16 0 0 1-32 0ZM363 183c-4-5 4-7 0-12M376 183c-4-5 4-7 0-12"
            fill="#0d5f57"
            stroke="#0d5f57"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="412" y="200" fontSize="24" fontWeight="600" fill="#bdeee3">
            Food &amp; Dining
          </text>
          <text x="340" y="288" fontSize="52" fontWeight="700" letterSpacing="-1.5" fill="#fff">
            Rp71.000
          </text>
          <circle cx="600" cy="140" r="28" fill="#ffd66b" />
          <CheckMark x={600} y={140} color="#12302c" />
        </g>
      </LiftOnHover>
    </ThumbnailFrame>
  );
}

export default NexArtaThumbnail;
