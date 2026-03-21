import * as React from "react"
import { cn } from "@/lib/utils"

export interface FabricSwatchProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  imageUrl: string;
  selected?: boolean;
}

const FabricSwatch = React.forwardRef<HTMLButtonElement, FabricSwatchProps>(
  ({ className, imageUrl, selected = false, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          "relative flex items-center justify-center w-12 h-12 rounded-full overflow-hidden transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          selected ? "border border-primary" : "border border-transparent",
          className
        )}
        {...props}
      >
        <div className={cn(
          "absolute inset-0 rounded-full",
          selected ? "m-1" : "m-0"
        )}>
          {/* We use an img tag, or ideally Next/Image if we had fixed dimensions imported.
              For flexibility, a standard img with object-cover works for the swatch. */}
          <img
            src={imageUrl}
            alt="Fabric swatch texture"
            className="w-full h-full object-cover rounded-full"
            loading="lazy"
          />
        </div>
      </button>
    )
  }
)
FabricSwatch.displayName = "FabricSwatch"

export { FabricSwatch }
