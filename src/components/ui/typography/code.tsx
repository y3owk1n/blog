import type React from "react";
import { cn } from "@/utils/cn";

function Code({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
	return (
		<code
			{...props}
			className={cn(
				"relative rounded bg-background px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold text-foreground",
				className,
			)}
		/>
	);
}

export { Code };
