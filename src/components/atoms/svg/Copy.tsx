function Copy({ $className = 'size-6' }: { $className?: string }) {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className={$className}
      >
        <rect x="8.25" y="8.25" width="12" height="12" rx="2.25" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 8.25V6A2.25 2.25 0 0 0 13.5 3.75H6A2.25 2.25 0 0 0 3.75 6v7.5A2.25 2.25 0 0 0 6 15.75h2.25"
        />
      </svg>
    </>
  );
}

export default Copy;
