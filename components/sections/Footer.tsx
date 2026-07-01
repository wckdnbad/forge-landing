import { LimeDot } from "@/components/ui/LimeDot";

const cols = [
  {
    title: "Product",
    links: [
      { href: "#coach", label: "AI Coach" },
      { href: "#explore", label: "Explore" },
      { href: "#nutrition", label: "Nutrition" },
      { href: "#progress", label: "Progress" },
    ],
  },
  {
    title: "Creators",
    links: [
      { href: "#creators", label: "Publish" },
      { href: "#", label: "Video Demos" },
      { href: "#", label: "Premium Plans" },
      { href: "#", label: "Apply Early" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "#", label: "Twitter / X" },
      { href: "#", label: "Instagram" },
      { href: "#", label: "TikTok" },
      { href: "#", label: "Contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              FORGE
              <LimeDot />
            </div>
            <p className="footer-tagline">
              A self-coaching fitness platform for beginners, trainers, and
              creators. Built around how people actually train.
            </p>
            <div className="footer-built">BUILT IN ACCRA, GHANA</div>
          </div>

          {cols.map((col) => (
            <div className="footer-col" key={col.title}>
              <h5>{col.title}</h5>
              <ul>
                {col.links.map((link, i) => (
                  <li key={i}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© 2026 FORGE · ALL RIGHTS RESERVED</span>
          <span>
            <a href="#">PRIVACY</a> · <a href="#">TERMS</a> · <a href="#">PRESS</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
