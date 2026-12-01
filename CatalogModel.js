// ============================================================
// MODEL LAYER  (the delivery rider)
// The ONLY file that talks to Supabase. It asks the database for rows
// and hands them back exactly as they came.
// Never here: drawing the screen (DOM), React state, business rules.
// ============================================================
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";

const PRODUCTS_URL = `${SUPABASE_URL}/rest/v1/products`;
const LIST_COLUMNS = "id,sku,name,category,price,stock,image_url";

// Every request goes through here: send the publishable key, check the answer.
async function getRows(url) {
  let res;
  try {
    res = await fetch(url, { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } });
  } catch {
    // fetch itself failed: no internet, or the address is wrong
    throw new Error("Could not reach the database. Check your internet connection.");
  }
  if (!res.ok) throw new Error(`Could not load products (${res.status})`);
  return res.json(); // Supabase always answers with an array (maybe empty)
}

// LIST: all lattes, narrowed by the search box and/or a category
export function fetchProducts({ search = "", category = "" } = {}) {
  let url = `${PRODUCTS_URL}?select=${LIST_COLUMNS}&order=name`;
  if (search) url += `&name=ilike.*${encodeURIComponent(search)}*`;
  if (category) url += `&category=eq.${encodeURIComponent(category)}`;
  return getRows(url);
}

// The category column only, used to draw the category buttons
export function fetchCategories() {
  return getRows(`${PRODUCTS_URL}?select=category&order=category`);
}

// DETAIL: one latte by its id (an unknown id answers 200 with [])
export function fetchProductById(id) {
  return getRows(`${PRODUCTS_URL}?select=*&id=eq.${encodeURIComponent(id)}`);
}
