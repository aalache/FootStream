"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import CategoryCard from "@/components/CategoryCard";
import { useCategories } from "@/hooks/useCategories";
import { effect, signal } from "@preact/signals-react";
import Channels from "@/components/Channels";
import { useSignals } from "@preact/signals-react/runtime";

const categoryId = signal<string>("");

const CategoriesPage = () => {
  // Fetch Categories

  const {
    data: categories = [],
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useCategories();

  // Select first Category automatically
  useEffect(() => {
    categoryId.value = categories[0]?.category_id;
  }, [categories]);

  useSignals();

  return (
    <main className="relative h-screen overflow-y-hidden scrollbar-none px-12 w-full grid grid-cols-10">
      {/* Categories Sidebar */}
      <div className="h-screen sticky inset-0 overflow-y-scroll scrollbar-none col-span-3 pt-20 pb-5  pr-5 border-r-[2.5px] border-slate-800/10 space-y-5">
        <h1 className="text-xl font-bold">Categories</h1>
        {categoriesLoading ? (
          <div>
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-neon-green mx-auto"></div>
            <p className="text-sm text-neon-green text-center w-ful p-3 ">
              Loading channels...
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {categories.map((category) => (
              <CategoryCard
                key={category.category_id}
                name={category.category_name}
                category_id={category.category_id}
                isSelected={category.category_id === categoryId.value}
                categoryId={categoryId}
              />
            ))}
          </div>
        )}
      </div>

      {/* Channels List */}
      <Channels categoryId={categoryId} />
    </main>
  );
};

export default CategoriesPage;
