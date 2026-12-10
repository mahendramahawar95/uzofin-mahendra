import "./loader.css";

type LoaderProps = {
  size?: "sm" | "md" | "lg";
  fullscreen?: boolean;
  showText?: boolean;
};

export function Loader({
  size = "md",
  fullscreen = false,
  showText = true,
}: LoaderProps) {
  const sizeClass =
    size === "sm" ? "loader--sm" : size === "lg" ? "loader--lg" : "";

  const content = (
    <div className={`loader ${sizeClass}`} role="status" aria-label="Loading">
      <div className="loader__orbit">
        <span className="loader__ring" />
        <span className="loader__ring loader__ring--inner" />
        <span className="loader__core" />
      </div>

      {showText && (
        <>
          <p className="loader__brand">uzofin</p>
          <p className="loader__tagline">
            <span style={{ "--i": 0 } as React.CSSProperties}>Connect.</span>
            <span style={{ "--i": 1 } as React.CSSProperties}>Control.</span>
            <span style={{ "--i": 2 } as React.CSSProperties}>Comply.</span>
          </p>
        </>
      )}
    </div>
  );

  return fullscreen ? <div className="loader-screen">{content}</div> : content;
}
