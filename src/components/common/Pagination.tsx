import { PaginationType as PaginationProps } from "@/types";

const Pagination = ({ current, totalPage, setPage }: PaginationProps) => {
  const hasPrev = current > 1;
  const hasNext = current < totalPage;

  if (totalPage <= 1) return null;

  return (
    <div className="mx-auto mt-5 max-w-4xl flex items-center justify-between px-6 pb-5 text-sm text-gray-400">
      <span>
        Page {current} of {totalPage}
      </span>
      <div className="flex gap-2">
        <button
          disabled={!hasPrev}
          onClick={() => setPage(current - 1)}
          className="rounded-lg border border-white/10 px-4 py-2 transition hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Prev
        </button>

        {Array.from({ length: totalPage }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`rounded-lg border px-3 py-2 transition ${
              p === current
                ? "border-gray-500/80 text-white"
                : "border-white/10 hover:bg-white/5"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          disabled={!hasNext}
          onClick={() => setPage(current + 1)}
          className="rounded-lg border border-white/10 px-4 py-2 transition hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
