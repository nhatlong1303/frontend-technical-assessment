import React, { useEffect } from "react";
import { User } from "@/types";

interface UserModalProps {
  user: User;
  onClose: () => void;
}

const UserModal = ({ user, onClose }: UserModalProps) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!user) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/10 bg-gray-900 p-8 shadow-2xl m-4 sm:m-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500/20 text-2xl font-bold text-indigo-300">
            {user.name[0]}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">{user.name}</h2>
            <p className="text-sm text-gray-400">@{user.username}</p>
          </div>
        </div>

        <div className="space-y-3 text-sm text-gray-300">
          <Item label="Email" value={user.email} />
          <Item label="Phone" value={user.phone} />
          <Item label="Website" value={user.website} />
          <Item label="Company" value={user.company.name} />
          <Item
            label="Address"
            value={`${user.address.street}, ${user.address.suite}, ${user.address.city} ${user.address.zipcode}`}
          />
        </div>

        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1 text-gray-500 transition hover:text-white"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

const Item = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className="flex gap-3">
      <span className="text-gray-500 min-w-16">{label}:</span>
      <span className="text-gray-200">{value}</span>
    </div>
  );
};
export default UserModal;
