export function BrandWordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 640 80" {...props}>
      <text x="0" y="58" fontFamily="monospace" fontSize="56" fontWeight="700" letterSpacing="6">MARGIN LABS</text>
    </svg>
  );
}

export function getWordmarkSVG(color: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="${color}" viewBox="0 0 640 80"><text x="0" y="58" font-family="monospace" font-size="56" font-weight="700" letter-spacing="6">MARGIN LABS</text></svg>`;
}
