import { footer } from "@/data/content";

export default function Footer() {
  return (
    <div className="wrap">
      <footer className="footer">
        <div className="wrap">
          <p className="frase">{footer.frase}</p>
          <a
            className="handle"
            href={footer.handleHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {footer.handle}
          </a>
        </div>
      </footer>
    </div>
  );
}
