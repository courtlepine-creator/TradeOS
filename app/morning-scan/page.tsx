import MorningScan from "../../components/MorningScan";

export default function MorningScanPage() {
  return (
    <main className="flex h-screen bg-slate-950 text-white">
      <section className="flex-1 p-10 overflow-auto">
        <MorningScan />
      </section>
    </main>
  );
}