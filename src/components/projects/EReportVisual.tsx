import clsx from 'clsx';
import Image from 'next/image';
import VisualTile from './VisualTile';

const rows = [
  { subject: 'Pendidikan Agama', passMark: 75, score: 88 },
  { subject: 'Bahasa Indonesia', passMark: 75, score: 84 },
  { subject: 'Matematika', passMark: 70, score: 88 },
  { subject: 'IPA', passMark: 70, score: 90 },
  { subject: 'IPS', passMark: 70, score: 86 },
];

const columns =
  'grid grid-cols-[minmax(0,1fr)_2.25rem_2.25rem] items-center @xs:grid-cols-[minmax(0,1fr)_3.5rem_3.5rem]';

function EReportVisual() {
  return (
    <VisualTile alt="E-Report Erenos: a report card with the pass mark and score for each subject">
      <div className="w-full rounded-lg bg-white px-3 pt-2 pb-1 text-sm text-slate-900 xl:pt-3 @md:px-5">
        <div className="mb-1 flex items-center gap-3">
          <Image
            src="/images/logo/erenos.png"
            alt=""
            width={28}
            height={35}
            className="h-8.75 w-7 object-contain"
          />
          <span className="flex flex-col leading-5">
            <span className="text-base font-semibold">Laporan hasil belajar</span>
            <span className="text-slate-600">Siswa Contoh, kelas 5A</span>
          </span>
        </div>
        <div className={clsx(columns, 'h-8 border-t border-slate-200 text-slate-600')}>
          <span>Mata pelajaran</span>
          <span>KKM</span>
          <span>Nilai</span>
        </div>
        {rows.map((row, index) => (
          <div
            key={row.subject}
            className={clsx(
              columns,
              'h-8 border-t border-slate-200',
              index === rows.length - 1 && 'hidden xl:grid',
            )}
          >
            <span className="truncate font-semibold">{row.subject}</span>
            <span className="text-slate-600">{row.passMark}</span>
            <span className="font-semibold">{row.score}</span>
          </div>
        ))}
      </div>
    </VisualTile>
  );
}

export default EReportVisual;
