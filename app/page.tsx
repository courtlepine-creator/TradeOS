export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold mb-2">
          TradeOS
        </h1>

        <p className="text-slate-400 mb-10">
          Decision Engine v0.1
        </p>

        <div className="grid grid-cols-3 gap-6">

          <div className="rounded-xl bg-slate-900 p-6">
            <h2 className="text-xl font-semibold mb-4">
              Market Environment
            </h2>

            <p>Trend Probability</p>

            <div className="text-4xl font-bold mt-3 text-green-400">
              74%
            </div>
          </div>

          <div className="rounded-xl bg-slate-900 p-6">
            <h2 className="text-xl font-semibold mb-4">
              Current Decision Zone
            </h2>

            <div className="text-2xl">
              Previous Week VAL
            </div>
          </div>

          <div className="rounded-xl bg-slate-900 p-6">
            <h2 className="text-xl font-semibold mb-4">
              Best Setup
            </h2>

            <div className="text-2xl text-green-400">
              Weekly VAL Reversal
            </div>

            <p className="mt-4 text-slate-400">
              Confidence: 89%
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}