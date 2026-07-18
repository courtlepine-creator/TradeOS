import Sidebar from "../components/Sidebar";

export default function Home() {
  return (
    <main className="flex h-screen bg-slate-950 text-white">
      <Sidebar />

      <section className="flex-1 p-10 overflow-auto">

        <h1 className="text-5xl font-bold">
          TradeOS
        </h1>

        <p className="text-slate-400 mt-2">
          Welcome back.
        </p>

        <div className="grid grid-cols-3 gap-6 mt-10">

          <div className="rounded-xl bg-slate-900 p-6">
            <h2 className="text-lg font-semibold">
              Market Environment
            </h2>

            <p className="mt-8 text-5xl font-bold text-slate-500">
              --
            </p>

          </div>

          <div className="rounded-xl bg-slate-900 p-6">
            <h2 className="text-lg font-semibold">
              Current Decision Zone
            </h2>

            <p className="mt-8 text-2xl">
              None
            </p>

          </div>

          <div className="rounded-xl bg-slate-900 p-6">
            <h2 className="text-lg font-semibold">
              Best Setup
            </h2>

            <p className="mt-8 text-2xl">
              Waiting...
            </p>

          </div>

        </div>

      </section>
    </main>
  );
}