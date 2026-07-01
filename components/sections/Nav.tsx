import { LimeDot } from "@/components/ui/LimeDot";

const links = [
  { href: "#coach", label: "Coach" },
  { href: "#creators", label: "Creators" },
  { href: "#explore", label: "Explore" },
  { href: "#download", label: "Download" },
];

export function Nav() {
  return (
    <nav className="nav">
      <div className="container nav-row">
        <a href="#" className="logo">
          FORGE
          <LimeDot />
        </a>
        <div className="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </div>
        <a href="#download" className="nav-cta">
          Get FORGE
        </a>
      </div>
    </nav>
  );
}
