import * as React from "react";

import { cn } from "@/lib/utils";

/** Styled native <select>, so the contact form works without client JS. */
function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      data-slot="native-select"
      className={cn(
        "border-input flex h-10 w-full rounded-md border bg-background px-3 py-1 text-base shadow-xs outline-none md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:border-red-600",
        className,
      )}
      {...props}
    />
  );
}

export { NativeSelect };
