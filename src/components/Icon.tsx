const paths = {
  arrow: 'M3 12h18m-8-8 8 8-8 8',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  index: 'M3 5h18M3 12h18M3 19h18',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
  play: 'M6 4l14 8-14 8Z',
  close: 'm5 5 14 14M19 5 5 19',
};

export default function Icon({ name = 'arrow', angle = 0 }: { name?: keyof typeof paths; angle?: number }) {
  return (
    <svg aria-hidden='true' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'>
      <path d={paths[name]} transform={`rotate(${angle} 12 12)`} />
    </svg>
  );
}
