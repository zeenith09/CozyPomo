import { WindowControls } from "../WindowControls/WindowControls";
import { Icon } from "@/components/ui/Icon/Icon";
import { BRAND, WINDOW_DOT_COLORS } from "@/lib/constants";
import type { DesktopApi } from "@/lib/types";
import "./CardHeader.css";

export function CardHeader({ desktop }: { desktop?: DesktopApi }) {
  return (
    <header className="card__header">
      <div className="card__brand">
        <span className="card__logo">
          <Icon name="heart" size={13} />
        </span>
        <h1 className="card__title">
          {BRAND.name}
          <span className="card__title-suffix">{BRAND.suffix}</span>
        </h1>
      </div>
      <div className="card__dots">
        {WINDOW_DOT_COLORS.map((color) => (
          <span key={color} className="card__dot" style={{ background: color }} />
        ))}
        {desktop && <WindowControls api={desktop} />}
      </div>
    </header>
  );
}
