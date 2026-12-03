import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Aurora, LogoMark } from "../components/ui";

export default function NotFound() {
  return (
    <section className="noise relative -mt-[68px] overflow-hidden pt-[68px]">
      <Aurora intensity={0.7} />
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0" />
      <div className="container-site relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <LogoMark className="h-14 w-14 animate-float" />
        <p className="mt-8 text-[7rem] font-semibold leading-none tracking-[-0.06em] text-ink-950 sm:text-[9rem]">
          4<span className="serif-accent text-gradient">0</span>4
        </p>
        <h1 className="mt-4 text-2xl font-semibold">This page wandered off</h1>
        <p className="mt-2 max-w-md text-ink-500">The link may be out of date, or the page may have moved.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            Go home
          </Link>
          <Link to="/software" className="btn-secondary">
            Browse software <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
