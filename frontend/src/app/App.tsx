import { Outlet, Route, Routes } from "react-router";
import { DesignSystemPage } from "../pages/DesignSystemPage";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";

export function App() {
  return (
    <Routes>
      <Route path="/design-system" element={<DesignSystemPage />} />
      <Route
        element={
          <main className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
            <Outlet />
          </main>
        }
      >
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
