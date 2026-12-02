import Image from "next/image";

/* 2:1 flags keep their true ratio; the rest are 3:2. Files live in /public/flags. */
const WIDE = new Set(["gb", "au", "nz", "my"]);

export function Flag({ code, height = 20, className = "" }: { code: string; height?: number; className?: string }) {
  const c = code.toLowerCase();
  const width = WIDE.has(c) ? height * 2 : Math.round(height * 1.5);
  return <Image src={`/flags/${c}.svg`} width={width} height={height} alt="" className={`flag ${className}`} />;
}

/* Country names used in the lead form, mapped to their flag. "Not sure yet" has none. */
export const formFlag: Record<string, string> = {
  "United Kingdom": "gb",
  "United States": "us",
  Canada: "ca",
  Australia: "au",
  Germany: "de",
  Ireland: "ie",
  Malaysia: "my",
  Italy: "it",
  Finland: "fi",
  Norway: "no",
  "New Zealand": "nz",
  "South Korea": "kr",
  Cyprus: "cy",
  Hungary: "hu",
  "Rest of Europe": "eu",
};
