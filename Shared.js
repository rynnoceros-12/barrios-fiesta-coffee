// ============================================================
// VIEW LAYER: small pieces every screen reuses (the waiter's trays)
// They only DRAW what they are given.
// Never here: fetch, state, business rules.
// ============================================================

const STORE_NAME = "Barrios Fiesta Coffee";
const STORE_TAGLINE = "Spanish lattes for Ateneans, flavored by real ingredients from across the Philippines.";

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#/">☕ {STORE_NAME}</a>
      <nav className="nav">
        <a href="#/">Home</a>
        <a href="#/browse">Browse</a>
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      {STORE_NAME} · ITMGT 45.03 Finals · Rynne Daven Barrios
    </footer>
  );
}

function Peso({ amount }) {
  return (
    <span className="price">
      ₱{Number(amount).toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </span>
  );
}

function AvailabilityBadge({ availability }) {
  return <span className={`badge badge-${availability.kind}`}>{availability.label}</span>;
}

function ProductTile({ item, large }) {
  if (item.image_url) {
    return <img className={large ? "tile tile-large" : "tile"} src={item.image_url} alt={item.name} />;
  }
  return (
    <div className={`tile tile-${item.category}${large ? " tile-large" : ""}`} aria-hidden="true">
      <span className="tile-cup">☕</span>
      <span className="tile-region">{item.category}</span>
    </div>
  );
}

function ProductCard({ item }) {
  return (
    <a className="card" href={`#/product/${item.id}`}>
      <ProductTile item={item} />
      <div className="card-body">
        <h3 className="card-title">{item.name}</h3>
        <div className="card-row">
          <Peso amount={item.price} />
          <AvailabilityBadge availability={item.availability} />
        </div>
      </div>
    </a>
  );
}

function LoadingState({ text }) {
  return (
    <div className="state" role="status">
      <div className="spinner" aria-hidden="true"></div>
      <p>{text}</p>
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="state state-error" role="alert">
      <h2>Something went wrong</h2>
      <p>{message}</p>
      <button type="button" className="btn" onClick={onRetry}>Retry</button>
    </div>
  );
}
