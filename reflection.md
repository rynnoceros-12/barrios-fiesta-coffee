# Reflection

## 1. RLS vs. hiding the key

I used to think the key needed protecting, but my publishable key shows up right in DevTools, so anyone can see it. What actually protects my data is RLS. It's like a lock on each table: `products` lets anyone look, but `orders` and `order_items` have no policy, so they stay locked even with the key. When `orders` was read with my key, Supabase answered 401.

## 2. Why my computed field lives in the ViewModel

My badge (Sold out, Only 3 left, In stock) comes from `availabilityOf` in the ViewModel. The database only keeps the stock number. As a column, I'd have to update it every time a cup sells, and it could end up wrong, like Davao Durian at stock 0 still saying "In stock." Computing it from stock keeps it right every time. It's a decision, and decisions are the ViewModel's job, not the View's or the Model's.

## 3. Why 200 with [] is correct

When I searched "zzz," nothing broke. The database answered, the answer was just "zero lattes." 200 means the request worked, not that something was found. An error is when the request can't go through at all, like when I'm offline. That's why my page shows "No lattes found" for zzz but "Something went wrong" with a Retry button when offline.

## 4. The hardest state

The Error state. At first I thought Retry just makes the message go away, but it has to actually ask the database again. I tested it by turning on Offline in DevTools, seeing the error, going back online, and pressing Retry. The lattes came back. I also learned that Empty and Error look alike but mean different things.

## 5. My three layers

- Model, `CatalogModel.js`: the only file that talks to Supabase. It sends the request and brings back the rows.
- ViewModel, `CatalogViewModel.js`: keeps track of each screen's state, decides the badge, and handles actions like search and retry.
- View, `Home.js`, `Catalog.js`, `ProductDetail.js`: just draws what the ViewModel gives it.

## 6. Worse than our GC2 build

People can only browse. There's no cart or checkout, so nobody can actually order a Barrios Fiesta latte yet, and the `orders` table stays empty. It also only runs on my laptop. And since Babel translates the code in the browser every time, the first load feels a bit slower.
