export default function Loading() {
  return (
    <div className="de-route-loading" role="status" aria-live="polite">
      <div className="de-route-loading-track">
        <span className="de-route-loading-bar" />
      </div>
      <span className="de-sr-only">Loading page</span>
    </div>
  );
}
