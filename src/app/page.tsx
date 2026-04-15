"use client";
import { useMemo, useState } from "react";
import useFetchAPI from "@/hooks/useFetchAPI";
import { User } from "@/types";
import InputSearch from "@/components/common/InputSearch";
import { userService, USERS_KEY } from "@/services/api";
import UserContainer from "@/features/dashboard/UserContainer";

const PAGE_SIZE = 5;

const Home = () => {
  const {
    data: users,
    loading,
    error,
  } = useFetchAPI<User[]>(USERS_KEY, userService.getUsers);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      (users ?? []).filter((u) =>
        u.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [users, search],
  );

  const totalPage = useMemo(() => {
    return Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  }, [filtered.length]);

  const pagination = useMemo(() => {
    return {
      current: page,
      pageSize: PAGE_SIZE,
      total: filtered.length,
      totalPage,
      setPage,
    };
  }, [page, filtered.length, totalPage, setPage]);

  return (
    <div className="size-full">
      <div className="mx-auto mb-8 max-w-4xl">
        <h1 className="mb-1 text-3xl font-bold tracking-tight">
          User Dashboard
        </h1>
        <p className="text-sm text-gray-400">
          {loading
            ? "Loading…"
            : `${filtered.length} user${filtered.length !== 1 ? "s" : ""}`}
        </p>
      </div>

      <InputSearch
        onChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
      />

      <UserContainer
        data={filtered}
        loading={loading}
        error={error}
        search={search}
        pagination={pagination}
      />
    </div>
  );
};

export default Home;
