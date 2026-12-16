import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Page Not Found — Greater Boston" };

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center bg-[#f3f1ea] px-[6vw] py-9 text-[#11110f]">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-9 md:grid-cols-2">
        <div>
          <p className="mb-4 font-semibold">404 · Greater Boston</p>
          <h1 className="max-w-[12ch] text-[clamp(2.75rem,6vw,6rem)] leading-[.99] font-bold tracking-tight">
            We couldn’t find that page.
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
            <Link href="/guide" className="rounded-full bg-[#11110f] px-6 py-3 text-white hover:bg-[#403f3b]">
              Open City Guide
            </Link>
            <Link href="/" className="py-3 underline underline-offset-4">Back home</Link>
          </div>
        </div>
        <div className="relative h-[32svh] overflow-hidden rounded-3xl md:h-[65svh]">
          <Image src="/images/boston/zakim-bridge.jpg" alt="" fill className="object-cover" sizes="(min-width: 768px) 44vw, 88vw" />
        </div>
      </div>
    </main>
  );
}
