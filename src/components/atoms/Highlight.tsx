function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 12"
        preserveAspectRatio="none"
        fill="currentColor"
        className="pointer-events-none absolute top-[calc(50%+0.55em)] left-0 h-[0.26em] w-full text-blue-600"
      >
        <path d="M1 11C70 4 180-.5 299 4 190 5.5 90 8.5 1 11Z" />
      </svg>
    </span>
  );
}

export default Highlight;
