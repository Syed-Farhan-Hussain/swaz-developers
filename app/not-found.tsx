import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-ivory">
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="text-xs uppercase tracking-[0.25em] text-steel">404</p>
        <h1 className="mt-6 font-display text-5xl font-medium sm:text-6xl">Page not found.</h1>
        <p className="mt-6 max-w-md text-lg text-slate">
          The page you are looking for does not exist or has been moved.
        </p>
        <ButtonLink href="/" className="mt-10">
          Back to Home
        </ButtonLink>
      </Container>
    </section>
  );
}
