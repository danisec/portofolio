function ArrowRight({ $className = 'size-6' }: { $className?: string }) {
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
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20m-6-6 6 6-6 6" />
      </svg>
    </>
  );
}

export default ArrowRight;
