import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface ListProps
	extends HTMLAttributes<HTMLUListElement | HTMLOListElement> {
	variant?: "unordered" | "ordered";
}

function List({ variant = "unordered", className, ...props }: ListProps) {
	const isUl = variant === "unordered";
	const isOl = variant === "ordered";

	return (
		<ul
			{...props}
			className={cn(
				"ml-6 list-disc [&>li]:mt-2",
				isUl && "list-disc",
				isOl && "list-decimal",
				className,
			)}
		/>
	);
}

export { List };
