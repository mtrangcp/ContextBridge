import { Link } from "react-router";
import { BrandLogo } from "../components/BrandLogo";

export function NotFoundPage() {
  return (
    <main className="mx-auto max-w-2xl px-cb-lg py-16 sm:py-24">
      <BrandLogo />
      <h1 className="mt-cb-lg text-cb-display">Không tìm thấy trang</h1>
      <Link
        className="mt-cb-md inline-block rounded-sm text-cb-label-lg text-cb-secondary underline"
        to="/"
      >
        Về trang chủ
      </Link>
    </main>
  );
}
