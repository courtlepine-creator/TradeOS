type RecommendationCardProps = {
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
}: RecommendationCardProps) {
  return (
    <div className="mt-8 rounded-xl bg-slate-900 p-6">

      <h2 className="mb-6 text-2xl font-bold">
        Trade Recommendation
      </h2>

      <div className="space-y-5">

        <div>
          <p className="text-slate-400">
            Market Environment
          </p>
          <p className="text-xl font-semibold">
            {environment}
          </p>
        </div>

        <div>
          <p className="text-slate-400">
            Direction
          </p>
          <p className="text-xl font-semibold">
            {direction}
          </p>
        </div>

        <div>
          <p className="text-slate-400">
            Trend Score
          </p>
          <p className="text-3xl font-bold text-green-400">
            {trendScore}
          </p>
        </div>

        <div>
          <p className="text-slate-400">
            Confidence
          </p>
          <p className="text-3xl font-bold text-blue-400">
            {confidence}%
          </p>
        </div>

        <div>
          <p className="text-slate-400">
            Primary Setup
          </p>
          <p className="text-xl">
            {setup}
          </p>
        </div>

        <div>
          <p className="text-slate-400">
            Status
          </p>
          <p className="rounded-lg bg-slate-800 p-3 font-semibold text-yellow-300">
            {status}
          </p>
        </div>

        <div>
          <p className="text-slate-400">
            Reason
          </p>
          <p>
            {reason}
          </p>
        </div>

        <div>
          <p className="text-slate-400">
            Next Decision Level
          </p>
          <p className="font-semibold text-cyan-300">
            {nextDecisionLevel}
          </p>
        </div>

      </div>

    </div>
  );
}