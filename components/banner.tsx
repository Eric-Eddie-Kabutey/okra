import { cn } from "@/lib/utils";
import { BannerPattern } from "./ui/icons";

// --- Banner Component ---
export default function Banner({ isVisible }: { isVisible: boolean }) {
  return (
    <div
      className={cn(
        "bg-black transition-[height] duration-300 ease-in-out overflow-hidden flex justify-between items-center",
        {
          "h-12": isVisible,
          "h-0": !isVisible,
        }
      )}
    >
          <span className="opacity-50">
              {/* special banner pattern */}
        <BannerPattern />
      </span>
      <span className="opacity-50">
        <BannerPattern className="transform -scale-x-100" />
      </span>
    </div>
  );
}