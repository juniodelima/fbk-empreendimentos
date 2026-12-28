/** Logo redesenhada a partir da imagem de 150 px. Provisória até chegar o vetor original. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 476 118" role="img" aria-label="FBK">
      <path fill="#E8D9CB" d="M24 13 64 3v62H38l-3-38-11-2zM28 85l32 6-1 24-33 2z" />
      <path fill="#5D5F69" d="m2 21 34 6 2 54-38 2z" />
      <g fill="currentColor">
        <path d="M78 3h113v20H100v26h88v20h-88v48H78z" />
        <path fillRule="evenodd" d="M204 3h104q20 0 20 20v16q0 12-9 19 13 6 13 21v18q0 20-20 20H204zm22 20v26h73q7 0 7-7V30q0-7-7-7zm0 46v28h77q7 0 7-7V76q0-7-7-7z" />
        <path d="M352 3h22v46h20l49-46h32l-60 57 61 57h-32l-50-48h-20v48h-22z" />
      </g>
    </svg>
  );
}
