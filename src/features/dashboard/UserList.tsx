import { useMemo } from "react";
import { PaginationType, User } from "@/types";

interface UserListProps {
  data: User[];
  loading: boolean;
  pagination: PaginationType;
  setSelected: (user: User) => void;
}

const UserList = ({
  data,
  loading,
  pagination,
  setSelected,
}: UserListProps) => {
  const dataSource = useMemo(() => {
    return data.slice(0, pagination.current * pagination.pageSize);
  }, [data, pagination.current, pagination.pageSize]);

  const hasMore = useMemo(() => {
    return pagination.current * pagination.pageSize < data.length;
  }, [pagination.current, data.length]);

  return (
    <>
      <div className="md:hidden">
        <ul className="divide-y divide-white/5">
          {loading &&
            Array.from({ length: pagination.pageSize }).map((_, i) => (
              <Skeleton key={i} />
            ))}

          {!loading &&
            dataSource.map((user) => (
              <li
                key={user.id}
                onClick={() => setSelected(user)}
                className="flex cursor-pointer items-center gap-4 px-5 py-4 hover:bg-white/5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-300">
                  {user.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-white">{user.name}</p>
                  <p className="truncate text-xs text-gray-400">{user.email}</p>
                </div>
                <p className="hidden shrink-0 text-xs text-gray-500 sm:block">
                  {user.company.name}
                </p>
              </li>
            ))}
        </ul>

        {!loading && hasMore && (
          <button
            onClick={() => pagination.setPage(pagination.current + 1)}
            className="w-full py-4 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
          >
            Load more
          </button>
        )}
      </div>
    </>
  );
};

const Skeleton = () => (
  <li className="flex animate-pulse items-center gap-4 px-5 py-4">
    <div className="h-10 w-10 shrink-0 rounded-full bg-white/10" />
    <div className="flex-1 space-y-2">
      <div className="h-3.5 w-2/5 rounded bg-white/10" />
      <div className="h-3 w-3/5 rounded bg-white/10" />
    </div>
  </li>
);

export default UserList;
