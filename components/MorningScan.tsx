"use client";

import { useState } from "react";
import RecommendationCard from "./RecommendationCard";
import { analyzeMorningScan } from "../engine/decisionEngine";
import { MarketFacts } from "../types/MorningScan";

export default function MorningScan() {
  const [weeklyContext, setWeeklyContext] = useState("");
  const [openLocation, setOpenLocation] = useState("");
  const [overnightInventory, setOvernightInventory] = useState("");
  const [newsToday, setNewsToday] = useState("");
  const [edgefulBias, setEdgefulBias] = useState("");

  const [result, setResult] = useState<
    ReturnType<typeof analyzeMorningScan> | null
  >(null);

  function analyze() {
    const facts: MarketFacts = {
      weeklyContext: weeklyContext as MarketFacts["weeklyContext"],
      openLocation: openLocation as MarketFacts["openLocation"],
      overnightInventory:
        overnightInventory as MarketFacts["overnightInventory"],
      newsToday: newsToday as MarketFacts["newsToday"],
      edgefulBias: edgefulBias as MarketFacts["edgefulBias"],
    };

    setResult(analyzeMorningScan(facts));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold">
          Pre-Market Scan
        </h1>

        <p className="text-slate-400 mt-2">
          Answer the objective market questions before the open.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Weekly Structure">
          <Question
            label="Current Price vs Weekly Value"
            value={weeklyContext}
            setValue={setWeeklyContext}
            options={[
              "Above Weekly VAH",
              "Inside Weekly Value",
              "Below Weekly VAL",
            ]}
          />
        </Section>

        <Section title="Previous Day Structure">
          <Question
            label="Where did we open?"
            value={openLocation}
            setValue={setOpenLocation}
            options={[
              "Above Yesterday High",
              "Inside Yesterday Range",
              "Below Yesterday Low",
            ]}
          />
        </Section>

        <Section title="Overnight Auction">
          <Question
            label="Overnight Inventory"
            value={overnightInventory}
            setValue={setOvernightInventory}
            options={[
              "Long",
              "Balanced",
              "Short",
            ]}
          />
        </Section>

        <Section title="Risk Events">
          <Question
            label="High Impact News Today"
            value={newsToday}
            setValue={setNewsToday}
            options={[
              "Yes",
              "No",
            ]}
          />
        </Section>

        <Section title="Directional Bias">
          <Question
            label="Higher Timeframe / Edgeful Bias"
            value={edgefulBias}
            setValue={setEdgefulBias}
            options={[
              "Bullish",
              "Neutral",
              "Bearish",
            ]}
          />
        </Section>
      </div>

      <button
        onClick={analyze}
        className="w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold hover:bg-blue-500 transition"
      >
        Generate Trade Plan
      </button>

      {result && (
        <RecommendationCard
          environment={result.environment}
          trendScore={result.trendScore}
          confidence={result.confidence}
          setup={result.setup}
          direction={result.direction}
          status={result.status}
          reason={result.reason}
          nextDecisionLevel={result.nextDecisionLevel}
        />
      )}
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="mb-4 text-xl font-semibold">
        {title}
      </h2>

      {children}
    </div>
  );
}

type QuestionProps = {
  label: string;
  value: string;
  setValue: (value: string) => void;
  options: string[];
};

function Question({
  label,
  value,
  setValue,
  options,
}: QuestionProps) {
  return (
    <div>
      <label className="mb-2 block font-medium text-slate-300">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white focus:border-blue-500 focus:outline-none"
      >
        <option value="">Select...</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}