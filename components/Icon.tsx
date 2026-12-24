import Image from "next/image";

/** Decorative icon exported from the design. */
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <Image src={`/icons/${name}.svg`} alt="" width={size} height={size} loading="eager" />;
}
