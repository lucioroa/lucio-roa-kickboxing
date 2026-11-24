import { footer } from "@/data/content";

export default function Footer() {
  return (
    <footer>
      <div className="wrap gutter">
        <span>{footer.left}</span>
        <span>{footer.right}</span>
      </div>
    </footer>
  );
}
