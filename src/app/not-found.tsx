import Link from "next/link";
import { Container, Section } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section spacing={true} className="min-h-[70vh] flex items-center">
      <Container className="max-w-2xl text-center space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">
          404 / NOT FOUND
        </p>
        <h1 className="font-sans text-4xl sm:text-5xl font-semibold text-foreground tracking-tight">
          Endpoint unreachable.
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          The requested route does not exist or has been refactored out of production.
        </p>
        <div className="pt-4">
          <Button asChild>
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
