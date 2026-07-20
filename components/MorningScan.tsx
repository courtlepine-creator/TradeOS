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

  const [result, setResult] = useState<ReturnType<
    typeof analyzeMorningScan
  > | null>(null);

  function analyze() {
    const facts: MarketFacts = {
      weeklyContext: weeklyContext as MarketFacts["weeklyContext"],
      openLocation: openLocation as MarketFacts["openLocation"],
      overnightInventory:
        overnightInventory as MarketFacts["overnightInventory"],
      newsToday: newsToday as MarketFacts["newsToday"],
      edgefulBias: edgefulBias as MarketFacts["edgefulBias"],
    };

    const recommendation = analyzeMorningScan(facts);

    setResult(recommendation);
  }

  return (
    <div className="rounded-xl bg-slate-900 p-6">

      <h2 className="text-2xl font-bold mb-6">
        Morning Scan
      </h2>

      <div className="space-y-5">

        <Question
          label="Weekly Context"
          value={weeklyContext}
          setValue={setWeeklyContext}
          options={[
            "Above Weekly VAH",
            "Inside Weekly Value",
            "Below Weekly VAL",
          ]}
        />

        <Question
          label="Today's Open"
          value={openLocation}
          setValue={setOpenLocation}
          options={[
            "Above Yesterday High",
            "Inside Yesterday Range",
            "Below Yesterday Low",
          ]}
        />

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

        <Question
          label="High Impact News"
          value={newsToday}
          setValue={setNewsToday}
          options={[
            "Yes",
            "No",
          ]}
        />

        <Question
          label="Edgeful Bias"
          value={edgefulBias}
          setValue={setEdgefulBias}
          options={[
            "Bullish",
            "Neutral",
            "Bearish",
          ]}
        />

      </div>

      <button
        onClick={analyze}
        className="mt-8 w-full rounded-lg bg-blue-600 py-3 font-semibold hover:bg-blue-500"
      >
        Analyze Morning Scan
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

      <label className="block mb-2 font-medium">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full rounded-lg bg-slate-800 border border-slate-700 p-3"
      >
        <option value="">
          Select...
        </option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}

      </select>

    </div>
  );
}
