import Link from "next/link";
import { site } from "@/content/site";
import { Icon } from "./Icon";

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label={`${site.name}, home`}>
      <span className="wordmark-tile">
        <Icon name="waveform-dark" />
      </span>
      {site.name}
    </Link>
  );
}
