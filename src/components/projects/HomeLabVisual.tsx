import clsx from 'clsx';
import ArrowRight from '@/components/atoms/svg/ArrowRight';
import VisualTile from './VisualTile';

const systems = [
  { name: 'Ad-blocking DNS', running: true },
  { name: 'Files', running: true },
  { name: 'Documents', running: true },
  { name: 'Apps', running: true },
  { name: 'AI assistant', running: true },
  { name: 'Automation', running: true },
  { name: 'Tunnel', running: true },
  { name: 'General server', running: true },
  { name: 'Media server', running: false },
];

const paths = [
  {
    from: 'Visitors',
    steps: [
      { title: 'Visitors', text: 'Open a public app' },
      { title: 'Tunnel', text: 'Outbound connection only' },
      { title: 'Public apps', text: 'Only what I publish' },
    ],
  },
  {
    from: 'Me',
    steps: [
      { title: 'Me', text: 'Laptop or phone, anywhere' },
      { title: 'Private network', text: 'Or single sign-on in a browser' },
      { title: 'All nine systems', text: 'For my account only' },
    ],
  },
];

export function HomeLabVisual({ isThumbnail }: { isThumbnail?: boolean }) {
  return (
    <VisualTile
      alt="Home lab: nine systems on one server. The media server is stopped and the other eight are running"
      isThumbnail={isThumbnail}
    >
      <div className="-mx-2 w-[calc(100%+1rem)] max-w-136 shrink-0 space-y-3 @xs:mx-0 @xs:w-full">
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-slate-600 p-1.5 @xs:gap-2 @xs:p-2 @md:gap-3 @md:p-3 dark:border-neutral-400">
          {systems.map(({ name, running }) => (
            <div
              key={name}
              className={clsx(
                'flex h-10 flex-col justify-center rounded-lg px-1 @xs:px-2 @md:h-13 xl:@md:h-15 @xl:px-3',
                running
                  ? 'bg-slate-50 dark:bg-neutral-900'
                  : 'border border-dashed border-slate-600 dark:border-neutral-400',
              )}
            >
              <span className="text-xs leading-4 font-semibold @md:text-sm @md:leading-5">
                {name}
              </span>
              <span className="text-muted hidden text-xs leading-4 @md:block">
                {running ? 'Running' : 'Stopped'}
              </span>
            </div>
          ))}
        </div>
        <p className="text-sm font-medium">One stopped, eight still running</p>
      </div>
    </VisualTile>
  );
}

export function HomeLabAccess() {
  return (
    <div className="space-y-7 rounded-2xl bg-slate-200 p-4 md:space-y-5 md:p-7 dark:bg-neutral-800">
      {paths.map((path) => (
        <ol
          key={path.from}
          className="mx-auto flex max-w-240 flex-col items-center gap-2 md:flex-row md:gap-4 xl:gap-6"
        >
          {path.steps.map((step, index) => (
            <li
              key={step.title}
              className={clsx(
                'flex w-full flex-col items-center gap-2 md:w-auto md:flex-row md:gap-4 xl:gap-6',
                index === 0 ? 'md:flex-1' : 'md:flex-[1.2]',
              )}
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="shrink-0 rotate-90 text-blue-600 md:rotate-0 dark:text-blue-400"
                >
                  <ArrowRight $className="size-6" />
                </span>
              )}
              <div className="w-full rounded-lg bg-slate-50 p-4 text-sm dark:bg-neutral-900">
                <p className="font-semibold">{step.title}</p>
                <p className="text-body mt-1">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      ))}
    </div>
  );
}
