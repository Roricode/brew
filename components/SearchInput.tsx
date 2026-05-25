"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";

interface SearchInputProps {
  placeholder?: string;
  defaultValue?: string;
  onSearch?: (query: string) => void;
  debounceMs?: number;
  className?: string;
}

export function SearchInput({
  placeholder  = "Search...",
  defaultValue = "",
  onSearch,
  debounceMs   = 0,
  className    = "",
}: SearchInputProps) {
  const [value, setValue] = useState(defaultValue);
  let debounceTimer: ReturnType<typeof setTimeout>;

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const q = e.target.value;
    setValue(q);
    if (onSearch && debounceMs > 0) {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => onSearch(q), debounceMs);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSearch?.(value);
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={`relative inline-flex items-center ${className}`}>
      <span className="absolute left-3.5 text-mocha-400 pointer-events-none text-sm select-none" aria-hidden="true">
        🔍
      </span>
      <input
        type="search"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label={placeholder}
        className="
          pl-9 pr-4 py-2.5 w-56
          bg-white border border-cream-300 rounded-full
          text-sm font-medium text-mocha-900 font-sans
          placeholder:text-mocha-400 placeholder:font-normal
          shadow-[0_1px_3px_rgba(28,10,0,.10),0_1px_2px_rgba(28,10,0,.06)]
          outline-none
          transition-[border-color,box-shadow] duration-150
          focus:border-terra-400
          focus:shadow-[0_0_0_3px_rgba(198,93,43,.15)]
        "
      />
      {value && (
        <button
          type="button"
          aria-label="Effacer"
          onClick={() => { setValue(""); onSearch?.(""); }}
          className="absolute right-3 text-mocha-400 hover:text-mocha-700 text-xs leading-none transition-colors duration-100"
        >
          ✕
        </button>
      )}
    </form>
  );
}
