import { Logo } from "@/components/Logo";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black">
      <Logo className="h-16 w-auto" priority />
    </div>
  );
}
