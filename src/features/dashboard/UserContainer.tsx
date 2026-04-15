import { PaginationType, User } from "@/types";
import { memo, useState } from "react";
import UserModal from "./UserModal";
import UserList from "./UserList";
import UserTable from "./UserTable";

interface UserContainerProps {
  data: User[];
  loading: boolean;
  error: Error | null;
  search: string;
  pagination: PaginationType;
}

const UserContainer = ({
  data,
  loading,
  error,
  search,
  pagination,
}: UserContainerProps) => {
  const [selected, setSelected] = useState<User | null>(null);

  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#161b22] shadow-xl">
      {selected && (
        <UserModal user={selected} onClose={() => setSelected(null)} />
      )}

      <UserTable
        data={data}
        loading={loading}
        pagination={pagination}
        setSelected={setSelected}
      />

      <UserList
        data={data}
        loading={loading}
        pagination={pagination}
        setSelected={setSelected}
      />

      {error && (
        <p className="flex min-h-75 items-center justify-center px-6 py-10 text-center text-red-400">
          Failed to load users: {error.message}
        </p>
      )}

      {!loading && !error && data.length === 0 && (
        <p className="flex min-h-75 items-center justify-center px-6 py-10 text-center text-gray-500">
          No users match &quot;{search}&quot;
        </p>
      )}
    </div>
  );
};

export default memo(UserContainer);
