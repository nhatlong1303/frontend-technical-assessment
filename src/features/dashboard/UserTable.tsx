import Pagination from "@/components/common/Pagination";
import { PaginationType, User } from "@/types";
import { useMemo } from "react";

interface UserTableProps {
  data: User[];
  loading: boolean;
  pagination: PaginationType;
  setSelected: (user: User) => void;
}

const UserTable = ({
  data,
  loading,
  pagination,
  setSelected,
}: UserTableProps) => {
  const { current, pageSize } = pagination;

  const dataSource = useMemo(() => {
    return data.slice((current - 1) * pageSize, current * pageSize);
  }, [data, current, pageSize]);

  return (
    <div
      className={`hidden md:block ${dataSource.length > 0 ? "min-h-100" : ""}`}
    >
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-gray-500">
            <th className="px-6 py-4 w-1/3">Name</th>
            <th className="px-6 py-4 w-1/3">Email</th>
            <th className="px-6 py-4 w-1/3">Company</th>
          </tr>
        </thead>
        <tbody>
          {loading &&
            Array.from({ length: pagination.pageSize }).map((_, i) => (
              <Skeleton key={i} />
            ))}

          {dataSource.map((user) => (
            <tr
              key={user.id}
              onClick={() => setSelected(user)}
              className="cursor-pointer border-b border-white/5 transition hover:bg-white/5"
            >
              <td className="px-6 py-4 font-medium text-white">{user.name}</td>
              <td className="px-6 py-4 text-gray-400">{user.email}</td>
              <td className="px-6 py-4 text-gray-400">{user.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination {...pagination} />
    </div>
  );
};

const Skeleton = () => (
  <tr className="animate-pulse border-b border-white/5">
    {[55, 65, 45].map((w, i) => (
      <td key={i} className="px-6 py-4 w-1/3">
        <div
          className="h-5 rounded-md bg-white/10"
          style={{ width: `${w}%` }}
        />
      </td>
    ))}
  </tr>
);

export default UserTable;
