// ============================================================
// VIEW LAYER: Home screen
// Draws the welcome sign, 2-3 featured lattes, and the way into Browse.
// Gets everything from useHome() (the ViewModel) through `vm`.
// Never here: fetch, state, business rules.
// ============================================================

function Home({ vm }) {
  return (
    <section>
      <div className="hero">
        <p className="eyebrow">{STORE_NAME}</p>
        <h1>{STORE_TAGLINE}</h1>
        <div className="hero-actions">
          <a className="btn" href="#/browse">Browse all lattes</a>
        </div>
        <div className="region-links">
          <a href="#/browse?category=luzon">Luzon</a>
          <a href="#/browse?category=visayas">Visayas</a>
          <a href="#/browse?category=mindanao">Mindanao</a>
        </div>
      </div>

      <h2 className="section-title">Featured today</h2>

      {vm.status === "loading" && <LoadingState text="Loading today's featured lattes..." />}

      {vm.status === "error" && <ErrorState message={vm.error} onRetry={vm.retry} />}

      {vm.status === "empty" && (
        <div className="state">
          <h2>Nothing featured right now</h2>
          <p>Every latte is sold out at the moment. Please check back soon.</p>
          <a className="btn" href="#/browse">See the full menu</a>
        </div>
      )}

      {vm.status === "ready" && (
        <div className="grid">
          {vm.featured.map((item) => <ProductCard key={item.id} item={item} />)}
        </div>
      )}
    </section>
  );
}
