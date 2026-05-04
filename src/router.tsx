import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
const Loader = lazy(() => import("@/components/Loader"));
const Test = lazy(() => import("@/pages/Tester"));

export default function Router() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route
          index
          element={
            // <PublicRoute>
            <Test />
            // </PublicRoute>
          }
        />
        {/* <Route path="/" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
         
        </Route> */}
      </Routes>
    </Suspense>
  );
}
