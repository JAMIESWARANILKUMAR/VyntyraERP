import { SkeletonCard } from "../../components/ui/skeleton-card";

export default function LoadingFaculty() {
  return (
    <main className="mx-auto max-w-7xl p-4 md:p-8">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <div className="glass mt-4 h-72 animate-pulse rounded-3xl" />
    </main>
  );
}
