import MorningScan from "../components/MorningScan";
import Sidebar from "../components/Sidebar";

export default function Home() {
  return (
    <main className="flex h-screen bg-slate-950 text-white">

      <Sidebar />

      <section className="flex-1 overflow-auto p-10">

        <MorningScan />

      </section>

    </main>
  );
}
