import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <section className="max-w-md space-y-5 text-center">
        <p className="section-eyebrow justify-center">404</p>
        <h1 className="font-heading text-3xl font-bold sm:text-4xl">Page not found</h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          The page you are looking for may have moved or no longer exists.
        </p>
        <div className="pt-2">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return home
          </Link>
        </div>
      </section>
    </main>
  );
};
