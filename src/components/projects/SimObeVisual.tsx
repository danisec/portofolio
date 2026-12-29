import clsx from 'clsx';
import VisualTile from './VisualTile';

interface CourseRow {
  name: string;
  shortName?: string;
  scores: (number | null)[];
  hideWhenShort?: boolean;
}

const rows: CourseRow[] = [
  { name: 'Agama', scores: [83.24, 83.24, null, null] },
  { name: 'Pancasila', scores: [81.67, 81.67, null, null] },
  { name: 'Bahasa Indonesia', shortName: 'B. Indonesia', scores: [null, 82.65, null, 82.65] },
  {
    name: 'Pemb. Berkelanjutan',
    shortName: 'Pembangunan',
    scores: [null, 78.1, 78.1, 78.1],
  },
  { name: 'Kewirausahaan', shortName: 'Wirausaha', scores: [null, null, 88, 88] },
  { name: 'Logika Matematika', scores: [null, null, 81.88, 81.88], hideWhenShort: true },
];

const columns =
  'grid grid-cols-[minmax(0,1fr)_repeat(4,2rem)] items-center @xs:grid-cols-[minmax(0,1fr)_repeat(4,2.75rem)] @md:grid-cols-[minmax(0,1fr)_repeat(4,3.75rem)] @lg:grid-cols-[minmax(0,1fr)_repeat(4,4.5rem)]';

function shade(score: number) {
  if (score >= 84.5) return 'bg-violet-300';
  if (score >= 80) return 'bg-violet-200';
  return 'bg-violet-100';
}

function SimObeVisual() {
  return (
    <VisualTile alt="SIM-OBE: courses scored against four learning outcomes, with darker cells for higher scores">
      <div className="w-full rounded-lg bg-white px-3 py-1 text-sm text-slate-900 @md:px-5">
        <div className={clsx(columns, 'h-8 font-medium text-slate-600')}>
          <span>Mata kuliah</span>
          {[1, 2, 3, 4].map((outcome) => (
            <span key={outcome} className="text-center">
              <span className="@md:hidden">C{outcome}</span>
              <span className="hidden @md:inline">CPL {outcome}</span>
            </span>
          ))}
        </div>
        {rows.map((row) => (
          <div
            key={row.name}
            className={clsx(
              columns,
              'h-9 border-t border-slate-200',
              row.hideWhenShort && 'hidden xl:grid',
            )}
          >
            <span className="truncate @md:hidden">{row.shortName ?? row.name}</span>
            <span className="hidden truncate @md:inline">{row.name}</span>
            {row.scores.map((score, index) =>
              score === null ? (
                <span key={index} className="mx-auto h-px w-2.5 bg-slate-300" />
              ) : (
                <span
                  key={index}
                  className={clsx(
                    'mx-0.5 flex h-7 items-center justify-center rounded font-semibold',
                    shade(score),
                  )}
                >
                  <span className="@md:hidden">{Math.round(score)}</span>
                  <span className="hidden @md:inline">{score.toFixed(2).replace('.', ',')}</span>
                </span>
              ),
            )}
          </div>
        ))}
      </div>
    </VisualTile>
  );
}

export default SimObeVisual;
