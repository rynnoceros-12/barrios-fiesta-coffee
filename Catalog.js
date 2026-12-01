// ============================================================
// VIEW LAYER: List screen (Browse)
// Draws the search box, the category buttons, and ONE of the 4 states.
// Gets everything from useCatalog() (the ViewModel) through `vm`.
// Never here: fetch, state, business rules.
// ============================================================

function Catalog({ vm }) {
  return (
    <section>
      <h1 className="page-title">Browse the menu</h1>

      <form
        className="search"
        role="search"
        onSubmit={(event) => { event.preventDefault(); vm.submitSearch(); }}
      >
        <label htmlFor="search-box" className="sr-only">Search lattes by name</label>
        <input
          id="search-box"
          type="search"
          placeholder="Search, e.g. mango"
          value={vm.draft}
          onChange={(event) => vm.setDraft(event.target.value)}
        />
        <button type="submit" className="btn">Search</button>
      </form>

      <div className="chips" aria-label="Filter by region">
        <button
          type="button"
          className={vm.category === "" ? "chip chip-active" : "chip"}
          aria-pressed={vm.category === ""}
          onClick={() => vm.chooseCategory("")}
        >
          All
        </button>
        {vm.categories.map((name) => (
          <button
            key={name}
            type="button"
            className={vm.category === name ? "chip chip-active" : "chip"}
            aria-pressed={vm.category === name}
            onClick={() => vm.chooseCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {vm.status === "loading" && <LoadingState text="Loading the menu..." />}

      {vm.status === "error" && <ErrorState message={vm.error} onRetry={vm.retry} />}

      {vm.status === "empty" && (
        <div className="state">
          <h2>No lattes found</h2>
          <p>
            Nothing matches
            {vm.search !== "" && <> the search <strong>"{vm.search}"</strong></>}
            {vm.search !== "" && vm.category !== "" && " in"}
            {vm.category !== "" && <> the region <strong>{vm.category}</strong></>}
            .
          </p>
          <button type="button" className="btn" onClick={vm.clearFilters}>Clear search</button>
        </div>
      )}

      {vm.status === "ready" && (
        <>
          <p className="result-count">{vm.items.length} latte{vm.items.length === 1 ? "" : "s"}</p>
          <div className="grid">
            {vm.items.map((item) => <ProductCard key={item.id} item={item} />)}
          </div>
        </>
      )}
    </section>
  );
}
