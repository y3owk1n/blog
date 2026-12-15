import type React from "react";
import { cn } from "@/utils/cn";

function Blockquote({
	className,
	...props
}: React.HTMLAttributes<HTMLElement>) {
	return (
		<blockquote
			{...props}
			className={cn("mt-6 border-l-2 pl-6 italic", className)}
		/>
	);
}

export { Blockquote };
