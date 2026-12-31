export function BrandMark(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 100 100" {...props}>
      <circle cx="50" cy="26" r="15" />
      <ellipse cx="50" cy="62" rx="17" ry="15" />
      <ellipse cx="22" cy="42" rx="17" ry="7" transform="rotate(-32 22 42)" />
      <ellipse cx="78" cy="42" rx="17" ry="7" transform="rotate(32 78 42)" />
      <ellipse cx="16" cy="62" rx="16" ry="6.5" />
      <ellipse cx="84" cy="62" rx="16" ry="6.5" />
      <ellipse cx="26" cy="80" rx="15" ry="6" transform="rotate(38 26 80)" />
      <ellipse cx="74" cy="80" rx="15" ry="6" transform="rotate(-38 74 80)" />
      <ellipse cx="40" cy="86" rx="6" ry="13" transform="rotate(14 40 86)" />
      <ellipse cx="60" cy="86" rx="6" ry="13" transform="rotate(-14 60 86)" />
    </svg>
  );
}

export function getMarkSVG(color: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="${color}" viewBox="0 0 100 100"><circle cx="50" cy="26" r="15"/><ellipse cx="50" cy="62" rx="17" ry="15"/><ellipse cx="22" cy="42" rx="17" ry="7" transform="rotate(-32 22 42)"/><ellipse cx="78" cy="42" rx="17" ry="7" transform="rotate(32 78 42)"/><ellipse cx="16" cy="62" rx="16" ry="6.5"/><ellipse cx="84" cy="62" rx="16" ry="6.5"/><ellipse cx="26" cy="80" rx="15" ry="6" transform="rotate(38 26 80)"/><ellipse cx="74" cy="80" rx="15" ry="6" transform="rotate(-38 74 80)"/><ellipse cx="40" cy="86" rx="6" ry="13" transform="rotate(14 40 86)"/><ellipse cx="60" cy="86" rx="6" ry="13" transform="rotate(-14 60 86)"/></svg>`;
}
