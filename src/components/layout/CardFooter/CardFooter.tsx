import { Icon } from "@/components/ui/Icon/Icon";
import "./CardFooter.css";

export function CardFooter({ hint, onOpenSettings }: { hint: string; onOpenSettings: () => void }) {
  return (
    <footer className="card__footer">
      <span className="card__hint">{hint}</span>
      <button type="button" className="card__settings" onClick={onOpenSettings}>
        <Icon name="gear" size={18} /> Settings
      </button>
    </footer>
  );
}
