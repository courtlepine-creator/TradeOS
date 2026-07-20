type Props = {
  environment: string;
  trendScore: number;
  confidence: number;
  setup: string;
  direction: string;
  status: string;
  reason: string;
  nextDecisionLevel: string;
};

export default function RecommendationCard({
  environment,
  trendScore,
  confidence,
  setup,
  direction,
  status,
  reason,
  nextDecisionLevel,
}: Props) {
  const statusColor =
    status === "READY"
      ? "bg-green-600"
      : status === "WAIT"
      ? "bg-yellow-500 text-black"
      : "bg-red-600";

  return (
    <div className="mt-8 rounded-xl bg-slate-800 border border-slate-700 p-6">

      <h2 className="text-2xl font-bold mb-6">
        Trade Recommendation
      </h2>

      <div className="grid grid-cols-2 gap-6">

        <InfoCard
          title="Environment"
          value={environment}
        />

        <InfoCard
          title="Confidence"
          value={`${confidence}%`}
        />

        <InfoCard
          title="Best Setup"
          value={setup}
        />

        <InfoCard
          title="Direction"
          value={direction}
        />

        <InfoCard
          title="Trend Score"
          value={trendScore.toString()}
        />

        <div>
          <p className="text-slate-400 text-sm mb-2">
            Status
          </p>

          <span
            className={`rounded-lg px-4 py-2 font-bold ${statusColor}`}
          >
            {status}
          </span>
        </div>

      </div>

      <div className="mt-8 rounded-lg bg-slate-900 p-5">

        <p className="text-slate-400 text-sm">
          Reason
        </p>

        <p className="mt-2 text-lg">
          {reason}
        </p>

      </div>

      <div className="mt-4 rounded-lg bg-slate-900 p-5">

        <p className="text-slate-400 text-sm">
          Next Decision Level
        </p>

        <p className="mt-2 text-lg font-semibold text-cyan-400">
          {nextDecisionLevel}
        </p>

      </div>

    </div>
  );
}

function InfoCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-lg bg-slate-900 p-4">
      <p className="text-slate-400 text-sm">
        {title}
      </p>

      <p className="mt-2 text-xl font-bold">
        {value}
      </p>
    </div>
  );
}
