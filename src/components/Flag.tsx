import Image from "next/image";

/* Flags that exist in /public/flags. Add the code here when you add a file. */
export const FLAG_CODES = ["au", "ca", "cy", "de", "eu", "fi", "fr", "gb", "hu", "ie", "it", "jp", "kr", "my", "nl", "no", "nz", "se", "us"];
const AVAILABLE = new Set(FLAG_CODES);

/* 2:1 flags keep their true ratio; the rest are 3:2. Unknown codes render nothing rather than a broken image. */
const WIDE = new Set(["gb", "au", "nz", "my"]);

export function Flag({ code, height = 20, className = "" }: { code: string; height?: number; className?: string }) {
  const c = code.toLowerCase();
  if (!AVAILABLE.has(c)) return null;
  const width = WIDE.has(c) ? height * 2 : Math.round(height * 1.5);
  return <Image src={`/flags/${c}.svg`} width={width} height={height} alt="" className={`flag ${className}`} />;
}
