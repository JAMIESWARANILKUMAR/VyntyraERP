import { SkeletonCard } from "../../components/ui/skeleton-card";

export default function LoadingAdmissions() {
  return (
    <main className="mx-auto max-w-7xl p-4 md:p-8">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="glass h-64 animate-pulse rounded-3xl" />
        <div className="glass h-64 animate-pulse rounded-3xl" />
      </div>
    </main>
  );
}
