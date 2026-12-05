import Link from "next/link";

import { Button } from "@/components/ui/button";

export function ProjectNotFound() {
  return (
    <div className="container mx-auto pt-40 pb-20 text-center">
      <h1 className="font-heading text-3xl font-bold mb-4">Project Not Found</h1>
      <p className="text-muted-foreground mb-8">The project you&apos;re looking for doesn&apos;t exist.</p>
      <Button asChild className="bg-accent text-accent-foreground">
        <Link href="/portfolio">Back to Portfolio</Link>
      </Button>
    </div>
  );
}
