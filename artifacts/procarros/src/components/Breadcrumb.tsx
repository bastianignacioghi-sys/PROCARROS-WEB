import { Link } from "wouter";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-sm py-4" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-2">
          {index > 0 && <span style={{ color: "#c0c0c0" }}>/</span>}
          {item.href && index < items.length - 1 ? (
            <Link
              href={item.href}
              className="transition-colors hover:text-[#e8420a]"
              style={{ color: "#9ca3af" }}
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium" style={{ color: "#111111" }}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
