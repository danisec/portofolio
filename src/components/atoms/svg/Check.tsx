function Check({ $className = 'size-6' }: { $className?: string }) {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className={$className}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 5.25 5.25L19.5 6.75" />
      </svg>
    </>
  );
}

export default Check;
