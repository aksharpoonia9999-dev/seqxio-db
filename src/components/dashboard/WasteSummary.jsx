"use client";

import { useState } from "react";
import { ArrowUpRightIcon, TriangleUpIcon } from "../common/Icons";

const days = [
  { day: "Mon", full: "Monday", lbs: 214.6 },
  { day: "Tue", full: "Tuesday", lbs: 158.2 },
  { day: "Wed", full: "Wednesday", lbs: 161.4 },
  { day: "Thu", full: "Thursday", lbs: 292.0 },
  { day: "Fri", full: "Friday", lbs: 150.9 },
  { day: "Sat", full: "Saturday", lbs: 249.3 },
  { day: "Sun", full: "Sunday", lbs: 258.2 },
];
const max = Math.max(...days.map((d) => d.lbs));

const Toggle = ({ options, value, onChange, label }) => (
  <div
    role="group"
    aria-label={label}
    className="flex rounded-5 bg-track p-0.5 text-[10px] leading-100"
  >
    {options.map((o) => (
      <button
        key={o}
        type="button"
        onClick={() => onChange(o)}
        aria-pressed={value === o}
        className={`focus-ring rounded-sm px-2 py-0.75 capitalize transition-colors ${
          value === o ? "bg-white text-ink shadow-sm" : "text-dark-gray"
        }`}
      >
        {o}
      </button>
    ))}
  </div>
);

const WasteSummary = () => {
  const [selected, setSelected] = useState(1);
  const [range, setRange] = useState("daily");
  const [unit, setUnit] = useState("lbs");

  const convert = (v) => (unit === "tons" ? v / 2000 : v);
  const fmt = (v) =>
    convert(v).toLocaleString("en-US", {
      minimumFractionDigits: 1,
      maximumFractionDigits: unit === "tons" ? 3 : 1,
    });

  return (
    <div className="card bg-white flex flex-col gap-4 pt-4! pb-6.5 pr-3.25! pl-4! xl:h-47 sm:col-span-2 sm:flex-row sm:gap-2 ">
      <div className="flex flex-col justify-between sm:w-[52%] sm:shrink-0">
        <h2 className="whitespace-nowrap text-[17px] font-medium leading-100 sm:text-[20px]">
          Collected Waste Summary
        </h2>
        <p className="mt-4 text-[52px] font-semibold leading-100 tracking-tight xl:text-[64px]">
          1,284.6
        </p>
        <div className="mt-4 flex items-center gap-2 whitespace-nowrap text-[12px] leading-100 text-bright-green">
          <span className="flex items-center gap-1 rounded-5 border border-bright-green bg-mint-light/40 px-1.5 py-0.75 text-[11px]">
            200
            <TriangleUpIcon />
          </span>
          Increased from last month
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-2">
          <Toggle
            label="Range"
            options={["daily", "weekly"]}
            value={range}
            onChange={setRange}
          />
          <Toggle
            label="Unit"
            options={["lbs", "tons"]}
            value={unit}
            onChange={setUnit}
          />
          <span className="flex h-6 w-6 ml-auto hover:scale-110 cursor-pointer transition-all duration-300 ease-out items-center justify-center rounded-full border border-ink">
            <ArrowUpRightIcon />
          </span>
        </div>

        <div className="mt-2 chart-bg bg-cover bg-center bg-no-repeat flex min-h-26.25 flex-1 items-end justify-between gap-1.5 border-t border-dashed border-line pt-2 sm:gap-2">
          {days.map((d, i) => {
            const active = i === selected;
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => setSelected(i)}
                aria-label={`${d.full}: ${fmt(d.lbs)} ${unit}`}
                className={`focus-ring relative flex h-full flex-1 flex-col items-center justify-end rounded-5 ${
                  active ? "bg-track" : ""
                }`}
              >
                {active && (
                  <span className="absolute left-1/2 top-0 z-10 w-max -translate-x-1/2 rounded-5 bg-white px-1.5 py-1 text-center text-[8px] leading-120 shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
                    {d.full}
                    <br />
                    <span className="text-bright-green">
                      {fmt(d.lbs)} {unit}
                    </span>
                  </span>
                )}
                <span
                  className="w-2.5 rounded-[3px] bg-mid-green sm:w-3"
                  style={{ height: `${(d.lbs / max) * 75}%` }}
                />
              </button>
            );
          })}
        </div>
        <div className="mt-1.5 flex justify-between gap-1.5 text-[9px] leading-100 text-body-text sm:gap-2">
          {days.map((d) => (
            <span key={d.day} className="flex-1 text-center uppercase">
              {d.day}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WasteSummary;
