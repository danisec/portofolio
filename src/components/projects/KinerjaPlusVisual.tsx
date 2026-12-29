import clsx from 'clsx';
import VisualTile from './VisualTile';

const rows = [
  { label: 'K1 Kompetensi', values: ['1', '3', '5'] },
  { label: 'K2 Pembelajaran', values: ['0,33', '1', '1'] },
  { label: 'K3 Kepatuhan', values: ['0,20', '1', '1'] },
];

const columns =
  'grid grid-cols-[minmax(0,1fr)_repeat(3,2.25rem)] @xs:grid-cols-[minmax(0,1fr)_repeat(3,3rem)] @md:grid-cols-[minmax(0,1fr)_repeat(3,5.5rem)]';

function KinerjaPlusVisual() {
  return (
    <VisualTile alt="KinerjaPlus: three criteria compared in pairs, with a consistency ratio of 0.025">
      <div className="w-full rounded-lg bg-white px-3 py-1 text-sm text-slate-900 @md:px-5">
        <div className={clsx(columns, 'h-9 items-center font-medium text-slate-600')}>
          <span>Kriteria</span>
          <span className="text-center">K1</span>
          <span className="text-center">K2</span>
          <span className="text-center">K3</span>
        </div>
        {rows.map((row, rowIndex) => (
          <div
            key={row.label}
            className={clsx(columns, 'h-11 items-center border-t border-slate-200 xl:h-12')}
          >
            <span className="truncate font-semibold">{row.label}</span>
            {row.values.map((value, columnIndex) => (
              <span
                key={columnIndex}
                className={clsx(
                  'mx-0.5 flex h-9 items-center justify-center rounded-md @xs:mx-1',
                  columnIndex > rowIndex && 'border border-slate-400 font-semibold',
                  columnIndex === rowIndex && 'bg-slate-100',
                  columnIndex < rowIndex && 'text-slate-600',
                )}
              >
                {value}
              </span>
            ))}
          </div>
        ))}
        <div className="flex h-11 items-center justify-between border-t border-slate-200 xl:h-12">
          <span className="font-medium">
            Rasio<span className="hidden @xs:inline"> konsistensi</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-base font-semibold">0,025</span>
            <span className="rounded bg-green-100 px-2 py-0.5 font-medium text-green-800">
              Konsisten
            </span>
          </span>
        </div>
      </div>
    </VisualTile>
  );
}

export default KinerjaPlusVisual;
