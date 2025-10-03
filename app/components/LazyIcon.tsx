import { lazy, Suspense } from "react";

const Icon = lazy(() =>
  import("../components/Icon").then((m) => ({ default: m.Icon }))
);

const LazyIcon = ({ show }: { show: boolean }) => {
  if (!show) return null;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Icon />
    </Suspense>
  );
};

export { LazyIcon };
