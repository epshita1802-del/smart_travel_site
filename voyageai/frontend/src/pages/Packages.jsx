import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSearch, FiSliders, FiX, FiCompass } from "react-icons/fi";
import TourCard from "../components/TourCard";
import FilterSidebar from "../components/FilterSidebar";
import EmptyState from "../components/EmptyState";
import Pagination from "../components/Pagination";
import AmbientTravelDecor from "../components/AmbientTravelDecor";
import useDocumentTitle from "../hooks/useDocumentTitle";
import useDebounce from "../hooks/useDebounce";
import * as tourService from "../services/tourService";

const QUICK_TOURS = [
  { label: "All Tours", query: "" },
  { label: "Leh Ladakh", query: "Ladakh" },
  { label: "Manali", query: "Manali" },
  { label: "Kerala & Munnar", query: "Munnar" },
  { label: "Jaipur", query: "Jaipur" },
  { label: "Goa", query: "Goa" },
  { label: "Rishikesh", query: "Rishikesh" },
];

const Packages = () => {
  useDocumentTitle("Tour Packages");
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [filters, setFilters] = useState({ category: "", difficulty: "", minPrice: "", maxPrice: "", duration: "" });
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ data: [], pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await tourService.getTours({
          search: debouncedSearch,
          ...filters,
          sort,
          page,
          limit: 9,
        });
        setResult(res);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [debouncedSearch, filters, sort, page]);

  const resetFilters = () => {
    setFilters({ category: "", difficulty: "", minPrice: "", maxPrice: "", duration: "" });
    setSearch("");
    setSort("");
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container-app py-8 relative overflow-x-hidden">
      <AmbientTravelDecor />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 relative z-10">
        <div>
          <span className="section-eyebrow">Handpicked Journeys</span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold mt-1.5">Tour Packages</h1>
          <p className="text-ink/50 text-sm mt-1">
            Find the perfect guided Indian tour for your next adventure.
          </p>
        </div>
        {!loading && (
          <div className="inline-flex items-center gap-2 text-xs font-semibold bg-white border border-ink/10 rounded-full px-4 py-2 self-start md:self-auto">
            <FiCompass className="text-coral-500" />
            <span>{result.total || result.data.length} tours available</span>
          </div>
        )}
      </div>

      <div className="card p-3.5 mb-6 relative z-10">
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <div className="flex items-center gap-2.5 flex-1 min-w-[200px] px-2">
            <FiSearch className="text-ink/40 shrink-0" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search tours by name, destination, or activity..."
              className="outline-none text-sm w-full bg-transparent"
            />
            {search && (
              <button
                onClick={() => {
                  setSearch("");
                  setPage(1);
                }}
                className="text-ink/40 hover:text-ink"
                aria-label="Clear search"
              >
                <FiX size={15} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="input-field !py-2 !w-auto text-sm"
            >
              <option value="">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top rated</option>
              <option value="duration">Shortest duration</option>
            </select>
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="btn-outline !py-2 lg:hidden shrink-0"
            >
              <FiSliders /> Filters
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-ink/5">
          <span className="text-xs font-semibold text-ink/40 mr-1">Popular:</span>
          {QUICK_TOURS.map((chip) => {
            const active = search.toLowerCase() === chip.query.toLowerCase();
            return (
              <button
                key={chip.label}
                onClick={() => {
                  setSearch(chip.query);
                  setPage(1);
                }}
                className={`text-xs font-medium px-3 py-1 rounded-full transition-colors ${
                  active
                    ? "bg-coral-500 text-white"
                    : "bg-sand-100 text-ink/70 hover:bg-coral-500/10 hover:text-coral-600"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-6 items-start relative z-10">
        <div className="hidden lg:block lg:sticky lg:top-24">
          <FilterSidebar
            filters={filters}
            onChange={(f) => {
              setFilters(f);
              setPage(1);
            }}
            onReset={resetFilters}
          />
        </div>

        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 bg-ink/50 lg:hidden flex justify-end">
            <div className="bg-sand-50 w-full max-w-xs h-full overflow-y-auto p-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-display font-semibold text-lg">Filters</h3>
                <button onClick={() => setMobileFiltersOpen(false)}><FiX size={22} /></button>
              </div>
              <FilterSidebar
                filters={filters}
                onChange={(f) => {
                  setFilters(f);
                  setPage(1);
                }}
                onReset={resetFilters}
              />
            </div>
          </div>
        )}

        <div className="min-w-0">
          {loading ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="h-80 rounded-2xl bg-ink/5 animate-pulse" />
              ))}
            </div>
          ) : result.data.length === 0 ? (
            <EmptyState
              title="No tours found"
              message="Try adjusting your search or filters."
              action={<button onClick={resetFilters} className="btn-outline">Reset filters</button>}
            />
          ) : (
            <>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {result.data.map((t) => (
                  <TourCard key={t._id} tour={t} />
                ))}
              </div>
              <Pagination page={result.page} pages={result.pages} onPageChange={handlePageChange} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Packages;
