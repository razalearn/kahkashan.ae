import Link from "next/link";

type CtaButton = {
  label: string;
  href: string;
  variant?: "dark" | "outline-gold";
};

type CtaBandProps = {
  title: string;
  titleAccent: string;
  light?: boolean;
  buttons: CtaButton[];
};

export default function CtaBand({ title, titleAccent, light = false, buttons }: CtaBandProps) {
  return (
    <section className={`support-cta-band ${light ? "support-cta-band-light" : ""}`}>
      <div className="support-cta-band-inner">
        <h2 className="support-cta-title">
          {title}
          <span className="support-cta-accent">{titleAccent}</span>
        </h2>
        <div className="support-cta-actions">
          {buttons.map((button) => (
            <Link
              key={button.href + button.label}
              href={button.href}
              className={button.variant === "outline-gold" ? "btn btn-outline-gold" : "btn btn-gold"}
            >
              {button.label}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
