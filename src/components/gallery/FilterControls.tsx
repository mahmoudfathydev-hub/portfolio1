import { NewButton } from "@/components/ui/new-button";
import { Badge } from "@/components/ui/badge";
import { Filter, Grid, List } from "lucide-react";
import { SearchBar } from "./SearchBar";

interface FilterControlsProps {
  categories: Array<{ id: string; name: string; count: number }>;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export function FilterControls({
  categories,
  selectedCategory,
  onCategoryChange,
  viewMode,
  onViewModeChange,
  searchTerm,
  onSearchChange,
}: FilterControlsProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">
        <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} />

        <div className="flex items-center gap-4" data-aos="fade-left">
          <div className="flex items-center gap-2 bg-gray-900/50 backdrop-blur-sm rounded-lg p-1 border border-gray-800/50">
            <NewButton
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange("grid")}
              className="p-2 rounded-md transition-all duration-300"
            >
              <Grid className="w-4 h-4" />
            </NewButton>
            <NewButton
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange("list")}
              className="p-2 rounded-md transition-all duration-300"
            >
              <List className="w-4 h-4" />
            </NewButton>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 justify-center" data-aos="fade-up">
        {categories.map((category) => (
          <NewButton
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            size="lg"
            onClick={() => onCategoryChange(category.id)}
            className="flex items-center gap-3 px-6 py-3 rounded-full border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-600/20"
          >
            <span className="font-medium">{category.name}</span>
            <Badge
              variant="secondary"
              className="bg-purple-600/20 text-purple-300 border-purple-600/30 px-2 py-1 rounded-full text-xs font-semibold"
            >
              {category.count}
            </Badge>
          </NewButton>
        ))}
      </div>
    </div>
  );
}
