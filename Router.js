// ============================================================
// ROUTER  (the signboard, not one of the 3 layers)
// Reads the part of the address after "#" and says which screen to show:
//   #/                      -> Home
//   #/browse                -> List
//   #/browse?category=luzon -> List, starting on one category
//   #/product/5             -> Detail for id 5
// ============================================================
const { useState, useEffect } = React;

export function parseHash(hash) {
  const clean = (hash || "").replace(/^#/, "") || "/";
  const [path, query = ""] = clean.split("?");
  const parts = path.split("/").filter(Boolean);
  const params = new URLSearchParams(query);

  if (parts[0] === "browse") return { screen: "list", category: params.get("category") || "" };
  if (parts[0] === "product") return { screen: "detail", id: parts[1] || "" };
  return { screen: "home" };
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    function onHashChange() {
      setRoute(parseHash(window.location.hash));
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route;
}
