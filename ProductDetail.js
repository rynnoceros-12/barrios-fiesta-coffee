// ============================================================
// VIEW LAYER: Detail screen
// Draws ONE latte, or "not found" for a wrong id, or loading / error.
// Gets everything from useProductDetail() (the ViewModel) through `vm`.
// Never here: fetch, state, business rules.
// ============================================================

function ProductDetail({ vm }) {
  if (vm.status === "loading") return <LoadingState text="Loading this latte..." />;

  if (vm.status === "error") return <ErrorState message={vm.error} onRetry={vm.retry} />;

  if (vm.status === "not-found") {
    return (
      <div className="state">
        <h2>Latte not found</h2>
        <p>We could not find a latte with the id <strong>"{vm.id}"</strong>. The link may be wrong, or the latte was removed from the menu.</p>
        <a className="btn" href="#/browse">Back to the menu</a>
      </div>
    );
  }

  const item = vm.item;
  return (
    <article className="detail">
      <a className="back-link" href="#/browse">← Back to the menu</a>
      <ProductTile item={item} large />
      <div className="detail-body">
        <p className="eyebrow">{item.category} · {item.sku}</p>
        <h1>{item.name}</h1>
        <div className="card-row">
          <Peso amount={item.price} />
          <AvailabilityBadge availability={item.availability} />
        </div>
        {item.description && <p className="description">{item.description}</p>}

        {item.availability.kind === "sold-out" ? (
          <p className="note note-soldout">
            Sold out for now. This flavor is out of season. Try another region's latte!
          </p>
        ) : (
          <p className="note">{item.stock} cups available today.</p>
        )}

        <a className="btn btn-secondary" href={`#/browse?category=${item.category}`}>
          More from {item.category}
        </a>
      </div>
    </article>
  );
}
