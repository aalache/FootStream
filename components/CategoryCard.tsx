import { effect, Signal } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";
import { memo } from "react";

interface CategoryCardProps {
  name: string;
  category_id: string;
  isSelected: boolean;
  categoryId: Signal<string>;
}

const CategoryCard = ({
  name,
  category_id,
  isSelected,
  categoryId,
}: CategoryCardProps) => {
  const handleCategoryClick = () => {
    categoryId.value = category_id;
  };

  return (
    <div
      className={`px-2 py-3 group  rounded-md cursor-pointer border-gray-400/10 flex items-center justify-between ${isSelected ? "bg-neon-green/10 " : "hover:bg-slate-800/40"}`}
      onClick={handleCategoryClick}
    >
      <h2
        className={`${isSelected ? "text-neon-green" : "text-slate-400 group-hover:text-neon-green"}`}
      >
        {name}
      </h2>
    </div>
  );
};

export default memo(CategoryCard, (prevProps, nextProps) => {
  return (
    prevProps.category_id === nextProps.category_id &&
    prevProps.name === nextProps.name &&
    prevProps.isSelected === nextProps.isSelected
    // prevProps.categoryId.value === nextProps.categoryId.value
  );
});
