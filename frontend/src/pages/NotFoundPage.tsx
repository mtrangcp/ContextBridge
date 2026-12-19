import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <>
      <h1 className="text-4xl font-semibold tracking-tight">
        Không tìm thấy trang
      </h1>
      <Link
        className="mt-5 inline-block font-medium text-blue-700 underline"
        to="/"
      >
        Về trang chủ
      </Link>
    </>
  );
}
