import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSearch, FiCompass, FiX } from "react-icons/fi";
import DestinationCard from "../components/DestinationCard";
import EmptyState from "../components/EmptyState";
import Pagination from "../components/Pagination";
import useDocumentTitle from "../hooks/useDocumentTitle";
import useDebounce from "../hooks/useDebounce";
import * as destinationService from "../services/destinationService";
import AmbientTravelDecor from "../components/AmbientTravelDecor";

const QUICK_DESTINATIONS = [
  { label: "All Destinations", query: "" },
  { label: "Manali", query: "Manali" },
  { label: "Kerala & Munnar", query: "Munnar" },
  { label: "Jaipur & Rajasthan", query: "Jaipur" },
  { label: "Goa Beaches", query: "Goa" },
  { label: "Leh Ladakh", query: "Ladakh" },
  { label: "Rishikesh", query: "Rishikesh" },
  { label: "Kaziranga", query: "Kaziranga" },
];

const Destinations = () => {
  useDocumentTitle("Destinations");
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ data: [], pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await destinationService.getDestinations({
          search: debouncedSearch,
          sort,
          page,
          limit: 12,
        });
        setResult(res);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [debouncedSearch, sort, page]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container-app py-8 relative">
      <AmbientTravelDecor />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 relative z-10">
        <div>
          <span className="section-eyebrow">Explore Incredible India</span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold mt-1.5">Curated Destinations</h1>
          <p className="text-ink/50 text-sm mt-1">
            Discover handpicked hill stations, coastal escapes, heritage cities, and wildlife retreats.
          </p>
        </div>
        {!loading && (
          <div className="inline-flex items-center gap-2 text-xs font-semibold bg-white border border-ink/10 rounded-full px-4 py-2 self-start md:self-auto">
            <FiCompass className="text-coral-500" />
            <span>Showing {result.data.length} of {result.total || result.data.length} destinations</span>
          </div>
        )}
      </div>

      <div className="card p-3.5 mb-5 relative z-10">
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <div className="flex items-center gap-2.5 flex-1 min-w-[220px] px-2">
            <FiSearch className="text-ink/40 shrink-0" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by city, state, or destination (e.g. Munnar, Jaipur, Ladakh)..."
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

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="input-field !py-2 !w-auto text-sm"
          >
            <option value="">Sort: Newest</option>
            <option value="rating">Sort: Top rated</option>
            <option value="budget-asc">Sort: Budget (low to high)</option>
            <option value="budget-desc">Sort: Budget (high to low)</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-ink/5">
          <span className="text-xs font-semibold text-ink/40 mr-1">Popular:</span>
          {QUICK_DESTINATIONS.map((chip) => {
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

      <div className="relative z-10">
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="aspect-[3/4] rounded-2xl bg-ink/5 animate-pulse" />
            ))}
          </div>
        ) : result.data.length === 0 ? (
          <EmptyState
            title="No destinations found"
            message="Try clearing your search or picking one of the popular destination tags above."
            action={
              <button
                onClick={() => {
                  setSearch("");
                  setSort("");
                  setPage(1);
                }}
                className="btn-outline"
              >
                Show all destinations
              </button>
            }
          />
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {result.data.map((d) => (
                <DestinationCard key={d._id} destination={d} />
              ))}
            </div>
            <Pagination page={result.page} pages={result.pages} onPageChange={handlePageChange} />
          </>
        )}
      </div>
    </div>
  );
};

export default Destinations;
