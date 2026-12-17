import { createPortal } from "react-dom";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ui/Button/Button";
import { Icon } from "@/components/ui/Icon/Icon";
import { FLOAT_BUTTON_ID, PAGE_DECORATIONS } from "@/lib/constants";
import { cx } from "@/lib/cx";
import "./WebPage.css";

type WebPageProps = {
  style: CSSProperties;
  card: ReactNode;
  floating: Window | null;
  floatingBusy: boolean;
  notice: string;
  onToggleFloating: () => void;
};

/** The browser layout: header, decorated page, and the optional pop-out copy of the card. */
export function WebPage({
  style,
  card,
  floating,
  floatingBusy,
  notice,
  onToggleFloating,
}: WebPageProps) {
  return (
    <div style={style} className="page">
      <header className="page__header">
        <div className="page__brand">
          <span className="page__logo">
            <Icon name="star" size={18} />
          </span>
          <span className="page__name">Study Buddy</span>
        </div>
        <Button
          id={FLOAT_BUTTON_ID}
          className="page__float"
          aria-pressed={!!floating}
          disabled={floatingBusy}
          onClick={onToggleFloating}
        >
          <Icon name="pin" size={17} />
          {floating ? "Close floating window" : "Float window"}
        </Button>
      </header>
      <main className="page__main">
        {PAGE_DECORATIONS.map(({ icon, size, className }) => (
          <div key={className} aria-hidden="true" className={cx("page__decoration", className)}>
            <Icon name={icon} size={size} />
          </div>
        ))}
        {notice && (
          <p role="status" className="page__notice">
            {notice}
          </p>
        )}
        <div className="page__card">{card}</div>
        <p className="page__tagline">
          <Icon name="heart" size={12} /> a cozy little pomodoro timer{" "}
          <Icon name="heart" size={12} />
        </p>
      </main>
      {floating &&
        createPortal(
          <div style={style} className="page__floating">
            {card}
          </div>,
          floating.document.body,
        )}
    </div>
  );
}
