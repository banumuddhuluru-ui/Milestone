import { useEffect, useMemo, useState } from "react";
import useFetch from "../hooks/useFetch.js";
import { productsUrl, categoriesUrl } from "../api/api.js";
import ProductCard from "../components/ProductCard.jsx";
import Filters from "../components/Filters.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import Pagination from "../components/Pagination.jsx";

const PAGE_SIZE = 8;

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);

  const { data: categories } = useFetch(categoriesUrl);
  const { data: products, loading, error, retry } = useFetch(productsUrl(category));

  // Go back to page 1 whenever the filters change
  useEffect(() => {
    setPage(1);
  }, [search, category, sort]);

  const visible = useMemo(() => {
    if (!products) return [];
    let list = products.filter((p) =>
      p.title.toLowerCase().includes(search.trim().toLowerCase())
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, search, sort]);

  const totalPages = Math.ceil(visible.length / PAGE_SIZE);
  const pageItems = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section>
      <div className="hero">
        <h1>Everyday things, well chosen</h1>
        <p>Browse clothing, jewellery and electronics. Add what you like, check out when ready.</p>
      </div>

      <Filters
        search={search}
        onSearch={setSearch}
        categories={categories || []}
        category={category}
        onCategory={setCategory}
        sort={sort}
        onSort={setSort}
      />

      {loading && <Loader text="Loading products..." />}
      {error && <ErrorMessage message={error} onRetry={retry} />}

      {!loading && !error && (
        <>
          <p className="muted results-count">
            {visible.length} {visible.length === 1 ? "product" : "products"}
          </p>
          {visible.length === 0 ? (
            <div className="state">
              <h2>No products match your search</h2>
              <p>Try a different word or clear the category filter.</p>
            </div>
          ) : (
            <div className="grid">
              {pageItems.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </section>
  );
}
