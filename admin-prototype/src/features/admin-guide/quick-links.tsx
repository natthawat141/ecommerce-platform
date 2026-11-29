import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type QuickLink = {
  title: string;
  detail: string;
  href: string;
  icon: LucideIcon;
};
export function QuickLinks({ links }: { links: QuickLink[] }) {
  return (
    <ul className="admin-quick-links">
      {links.map(({ title, detail, href, icon: Icon }) => (
        <li key={href}>
          <a className="follow-link" href={href}>
            <span className="follow-icon" data-tone="blue">
              <Icon aria-hidden="true" />
            </span>
            <span className="follow-label">
              <strong>{title}</strong>
              <small>{detail}</small>
            </span>
            <ArrowRight className="follow-arrow" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
