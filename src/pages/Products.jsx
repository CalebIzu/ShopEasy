import { useMemo } from "react";
import { useSearchParams } from "react-router";

import useApi from "../hooks/useApi";
import useDocumentTitle from "../hooks/useDocumentTitle";

import { getAllProducts } from "../api/products";

import Filters from "../components/products/Filters";
import Pagination from "../components/products/Pagination";
import ProductGrid from "../components/products/ProductGrid";

import Spinner from "../components/ui/Spinner";
import ErrorMessage from "../components/ui/ErrorMessage";
import EmptyState from "../components/ui/EmptyState";

const PAGE_SIZE = 12;

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const { data, loading, error, refetch } = useApi(
    (signal) => getAllProducts({ signal }),
    []
  );

  useDocumentTitle("Products");

  // 1. Read every filter from the URL
  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const minPrice = searchParams.get("minPrice") ?? "";
  const maxPrice = searchParams.get("maxPrice") ?? "";
  const sort = searchParams.get("sort") ?? "default";

  const page = Math.max(
    1,
    Number(searchParams.get("page")) || 1
  );

  // 2. Change some filters, keep the rest
  function updateFilters(changes, options) {
    const next = new URLSearchParams(searchParams);

    for (const [key, value] of Object.entries(changes)) {
      if (value && value !== "default") {
        next.set(key, String(value));
      } else {
        next.delete(key);
      }
    }

    // A new filter starts again at page 1
    if (!("page" in changes)) {
      next.delete("page");
    }

    setSearchParams(next, options);
  }

  // 3. Category list, worked out from the products themselves
  const categories = useMemo(
    () =>
      [
        ...new Set(
          (data?.products ?? []).map((p) => p.category)
        ),
      ].sort(),
    [data]
  );

  // 4. Filter and sort
  // Only re-runs when the data or a filter changes
  const results = useMemo(() => {
    let list = data?.products ?? [];

    const text = q.trim().toLowerCase();

    if (text) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(text) ||
          p.description.toLowerCase().includes(text) ||
          (p.brand ?? "").toLowerCase().includes(text)
      );
    }

    if (category) {
      list = list.filter((p) => p.category === category);
    }

    if (minPrice) {
      list = list.filter((p) => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      list = list.filter((p) => p.price <= Number(maxPrice));
    }

    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [data, q, category, minPrice, maxPrice, sort]);

  // 5. Cut out the current page
  const totalPages = Math.ceil(results.length / PAGE_SIZE);

  const pageItems = results.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  function goToPage(p) {
    updateFilters({ page: p === 1 ? "" : p });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <div className="shop-layout">
      <Filters
        filters={{ q, category, minPrice, maxPrice, sort }}
        categories={categories}
        onChange={updateFilters}
        onClear={() => setSearchParams({})}
      />

      <section>
        <h1>Products</h1>

        {loading && <Spinner text="Loading products..." />}

        {error && (
          <ErrorMessage
            message={error}
            onRetry={refetch}
          />
        )}

        {!loading && !error && (
          results.length === 0 ? (
            <EmptyState title="No products match your filters">
              <button
                className="btn btn-secondary"
                onClick={() => setSearchParams({})}
              >
                Clear filters
              </button>
            </EmptyState>
          ) : (
            <>
              <p className="muted" role="status">
                {results.length} products found
              </p>

              <ProductGrid products={pageItems} />

              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={goToPage}
              />
            </>
          )
        )}
      </section>
    </div>
  );
}