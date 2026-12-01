// ============================================================
// VIEWMODEL LAYER  (the chef)
// Holds the state of each screen (loading / empty / error / ready),
// makes the decisions, and gives the View simple actions to call.
// Consumed by the screens as hooks: useHome(), useCatalog(), useProductDetail().
// Never here: fetch (that is the Model's job), document / DOM.
// ============================================================
import { fetchProducts, fetchCategories, fetchProductById } from "./CatalogModel.js";

const { useState, useEffect } = React; // React comes from the CDN script in index.html

export const LOW_STOCK_LIMIT = 4; // 4 or fewer left = "low stock"
const FEATURED_COUNT = 3;

// ------------------------------------------------------------
// THE ONE COMPUTED FIELD: availability
// Not a column in the table. Calculated from `stock` every time,
// so the badge is always right when the stock changes.
// ------------------------------------------------------------
export function availabilityOf(stock) {
  if (stock <= 0) return { kind: "sold-out", label: "Sold out" };
  if (stock <= LOW_STOCK_LIMIT) return { kind: "low", label: `Only ${stock} left` };
  return { kind: "in-stock", label: "In stock" };
}

function withAvailability(row) {
  return { ...row, availability: availabilityOf(row.stock) };
}

// ------------------------------------------------------------
// HOME: 3 featured lattes (in stock, highest price first)
// ------------------------------------------------------------
export function useHome() {
  const [status, setStatus] = useState("loading");
  const [featured, setFeatured] = useState([]);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    fetchProducts()
      .then((rows) => {
        if (cancelled) return;
        const picks = rows
          .map(withAvailability)
          .filter((item) => item.availability.kind !== "sold-out")
          .sort((a, b) => b.price - a.price)
          .slice(0, FEATURED_COUNT);
        setFeatured(picks);
        setStatus(picks.length > 0 ? "ready" : "empty");
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setStatus("error");
      });
    return () => { cancelled = true; };
  }, [attempt]);

  return { status, featured, error, retry: () => setAttempt((n) => n + 1) };
}

// ------------------------------------------------------------
// LIST (Browse): search box + category buttons
// ------------------------------------------------------------
export function useCatalog(startCategory = "") {
  const [status, setStatus] = useState("loading");
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");     // what is typed in the box right now
  const [search, setSearch] = useState("");   // what was actually searched
  const [category, setCategory] = useState(startCategory);
  const [categories, setCategories] = useState([]);
  const [attempt, setAttempt] = useState(0);

  // Ask for the lattes every time the search, the category or Retry changes
  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    fetchProducts({ search, category })
      .then((rows) => {
        if (cancelled) return;
        setItems(rows.map(withAvailability));
        setStatus(rows.length > 0 ? "ready" : "empty"); // 200 + [] = EMPTY, not error
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setStatus("error");
      });
    return () => { cancelled = true; };
  }, [search, category, attempt]);

  // The list of category buttons (luzon, visayas, mindanao), no duplicates
  useEffect(() => {
    let cancelled = false;
    fetchCategories()
      .then((rows) => {
        if (!cancelled) setCategories([...new Set(rows.map((row) => row.category))]);
      })
      .catch(() => {
        if (!cancelled) setCategories([]); // the main list shows the error state
      });
    return () => { cancelled = true; };
  }, [attempt]);

  return {
    status, items, error, draft, search, category, categories,
    setDraft,
    submitSearch: () => setSearch(draft.trim()),
    chooseCategory: (value) => setCategory(value),
    clearFilters: () => { setDraft(""); setSearch(""); setCategory(""); },
    retry: () => setAttempt((n) => n + 1),
  };
}

// ------------------------------------------------------------
// DETAIL: one latte by id, with "not found" for a wrong id
// ------------------------------------------------------------
export function useProductDetail(rawId) {
  const id = String(rawId ?? "");
  const isValidId = /^\d+$/.test(id); // ids are whole numbers; "abc" can't exist
  const [status, setStatus] = useState(isValidId ? "loading" : "not-found");
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!isValidId) {
      setStatus("not-found");
      return;
    }
    let cancelled = false;
    setStatus("loading");
    fetchProductById(id)
      .then((rows) => {
        if (cancelled) return;
        if (rows.length === 0) {
          setStatus("not-found"); // unknown id answers 200 with [], not 404
          return;
        }
        setItem(withAvailability(rows[0]));
        setStatus("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setStatus("error");
      });
    return () => { cancelled = true; };
  }, [id, isValidId, attempt]);

  return { status, item, error, id, retry: () => setAttempt((n) => n + 1) };
}
