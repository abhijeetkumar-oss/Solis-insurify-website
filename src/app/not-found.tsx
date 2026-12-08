// src/app/not-found.tsx

import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import Image from "next/image";
import Link from "next/link";
import ErrorImg from "../../public/images/404 Error.svg";

// Served with a real 404 by .htaccess (ErrorDocument), but give it its own
// title so it does not share the homepage's, and keep it out of the index.
export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Layout>
      <main className="flex flex-col items-center justify-center h-screen text-center mt-22">
        <div className="flex flex-col md:flex-row items-center justify-center gap-10">
          {/* ✅ Left: Image */}
          <div className="w-full md:w-1/2 flex justify-center">
            <Image
              src={ErrorImg}
              alt="404 Not Found"
              className="max-w-sm md:max-w-md"
              priority
            />
          </div>

          {/* ✅ Right: Text */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-gray-700">
            <h1 className="text-6xl font-bold">404</h1>
            <p className="mt-4 text-lg">
              Sorry, this page could not be found.
            </p>
            <Link
              href="/"
              className="mt-6 px-6 py-3 bg-[#F26422] text-white rounded-lg hover:bg-blue-700 transition"
            >
              Go Back Home
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
