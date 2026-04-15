import useDebounce from "@/hooks/useDebounce";
import { useEffect, useState } from "react";

interface InputSearchProps {
  onChange: (value: string) => void;
  placeholder?: string;
}

const InputSearch = ({
  onChange,
  placeholder = "Search...",
}: InputSearchProps) => {
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search, 300);

  useEffect(() => {
    onChange(debounced);
  }, [debounced]);

  return (
    <div className="mx-auto mb-6 max-w-4xl">
      <input
        type="text"
        placeholder={placeholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />
    </div>
  );
};

export default InputSearch;
