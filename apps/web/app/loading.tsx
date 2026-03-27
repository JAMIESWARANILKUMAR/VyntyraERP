import { SkeletonCard } from "../components/ui/skeleton-card";

export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl p-4 md:p-8">
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <div className="glass h-72 animate-pulse rounded-3xl" />
    </main>
  );
}
