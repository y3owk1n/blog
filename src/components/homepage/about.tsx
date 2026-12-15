import Markdown from "@/components/markdown";
import { getAbout } from "@/lib/content";

async function About(): Promise<JSX.Element> {
	return (
		<section className="space-y-4">
			<h2
				id="about"
				className="scroll-m-20 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
			>
				About
			</h2>
			<Markdown source={await getAbout()} />
		</section>
	);
}

export default About;
