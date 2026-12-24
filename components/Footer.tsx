import { demos, site } from "@/content/site";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="footer wrap">
      <p className="signature">
        <Icon name="waveform-orange" />
        <span>{`${site.name}  /  ${site.role}`}</span>
      </p>
      <p className="footer-list">{demos.map((demo) => demo.title).join("  /  ")}</p>
    </footer>
  );
}
