import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Logo } from "@/components/brand/Logo";
import Backdrop from "@/components/landing/Backdrop";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 text-center">
      <Backdrop />
      <Logo className="absolute left-6 top-6" markClassName="h-7 w-7 text-primary" />
      <p className="relative font-display text-[clamp(7rem,22vw,16rem)] leading-none text-primary">404</p>
      <h1 className="relative mt-2 text-4xl">This page isn't on the resume.</h1>
      <p className="relative mt-3 max-w-md text-muted-foreground">The link may be old or mistyped. Head back and pick up where you left off.</p>
      <Link to="/" className="relative mt-8 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-105 active:scale-95">Back to home</Link>
    </div>
  );
};

export default NotFound;
