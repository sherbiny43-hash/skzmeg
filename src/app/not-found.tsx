import Link from "next/link";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-5 pt-20">
      <p className="font-mono text-xs uppercase tracking-widest2 text-blood mb-4">
        404
      </p>
      <h1 className="font-display text-4xl sm:text-6xl text-bone uppercase tracking-tight mb-6">
        Not Found
      </h1>
      <p className="text-ash text-sm mb-10 max-w-sm">
        This piece doesn&rsquo;t exist, sold out permanently, or the link is
        broken.
      </p>
      <Link href="/shop">
        <Button variant="primary">Back To Shop</Button>
      </Link>
    </div>
  );
}
