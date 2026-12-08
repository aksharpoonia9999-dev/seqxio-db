"use client";

import { useState } from "react";
import Icons from "../common/Icons";

const daily = [
  { label: "Mon", name: "Monday", lbs: 145.3, height: 65 },
  { label: "Tue", name: "Tuesday", lbs: 158.2, height: 45 },
  { label: "Wed", name: "Wednesday", lbs: 132.7, height: 55 },
  { label: "Thu", name: "Thursday", lbs: 190.4, height: 100 },
  { label: "Fri", name: "Friday", lbs: 138.9, height: 52 },
  { label: "Sat", name: "Saturday", lbs: 176.5, height: 85 },
  { label: "Sun", name: "Sunday", lbs: 174.1, height: 83 },
];

const weekly = [
  { label: "Week 1", name: "Week 1", lbs: 610.4, height: 60 },
  { label: "Week 2", name: "Week 2", lbs: 680.3, height: 72 },
  { label: "Week 3", name: "Week 3", lbs: 720.1, height: 55 },
  { label: "Week 4", name: "Week 4", lbs: 655.8, height: 85 },
  { label: "Week 5", name: "Week 5", lbs: 790.2, height: 70 },
  { label: "Week 6", name: "Week 6", lbs: 812.6, height: 95 },
];

const Toggle = ({ options, value, onChange, label }) => (
  <div
    role="group"
    aria-label={label}
    className="flex rounded-5 bg-track p-0.5 text-[10px] leading-100"
  >
    {options.map(([key, text]) => (
      <button
        key={key}
        type="button"
        onClick={() => onChange(key)}
        aria-pressed={value === key}
        className={`focus-ring cursor-pointer rounded-sm px-2 py-0.75 transition-colors ${
          value === key ? "bg-white text-ink shadow-sm" : "text-dark-gray"
        }`}
      >
        {text}
      </button>
    ))}
  </div>
);

const WasteSummary = () => {
  const [period, setPeriod] = useState("daily");
  const [unit, setUnit] = useState("lbs");
  const [hovered, setHovered] = useState(null);

  const data = period === "daily" ? daily : weekly;

  const fmt = (v) =>
    (unit === "tons" ? v / 2000 : v).toLocaleString("en-US", {
      minimumFractionDigits: 1,
      maximumFractionDigits: unit === "tons" ? 3 : 1,
    });

  const changePeriod = (value) => {
    setPeriod(value);
    setHovered(null);
  };

  return (
    <div className="card @container flex min-h-47 min-w-0 flex-col bg-white pt-4! pb-6.5! pr-3.25! pl-4! sm:col-span-2">
      <div className="flex flex-1 flex-col gap-4 @[26rem]:flex-row @[26rem]:gap-2">
        <div className="flex shrink-0 flex-col justify-between @[30rem]:w-[52%]">
          <h2 className="text-[17px] font-medium leading-100 @[26rem]:whitespace-nowrap @[30rem]:text-[20px]">
            Collected Waste Summary
          </h2>

          <p className="mt-4 text-[52px] font-semibold leading-100 tracking-tight @[30rem]:text-[64px]">
            1,284.6
          </p>

          <p className="mt-4 flex items-center gap-2 text-[12px] leading-100 text-mid-green">
            <span className="flex items-center gap-1 rounded-5 border border-mid-green px-1.5 py-0.75 text-[11px]">
              200
              <Icons icon="triangleUp" />
            </span>
            Increased from last month
          </p>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-2">
            <Toggle
              label="Range"
              options={[
                ["daily", "Daily"],
                ["weekly", "Weekly"],
              ]}
              value={period}
              onChange={changePeriod}
            />
            <Toggle
              label="Unit"
              options={[
                ["lbs", "lbs"],
                ["tons", "tons"],
              ]}
              value={unit}
              onChange={setUnit}
            />
            <span className="ml-auto flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ink text-ink transition-transform duration-300 ease-out hover:scale-110">
              <Icons icon="arrowUpRight" />
            </span>
          </div>

          <div className="relative mt-2 flex min-h-26.25 flex-1 flex-col pt-2">
            <div className="pointer-events-none absolute inset-x-0 top-2 bottom-0 flex flex-col justify-between">
              {[1, 2, 3, 4, 5].map((line) => (
                <div
                  key={line}
                  className="w-full border-t border-dashed border-[#e3e7e5]"
                />
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t-2 border-[#e5e7e9]" />

            <div className="relative z-10 flex flex-1 justify-between gap-1.5 @[30rem]:gap-2">
              {data.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`${item.name}: ${fmt(item.lbs)} ${unit}`}
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(index)}
                  onBlur={() => setHovered(null)}
                  onClick={() => setHovered(index)}
                  className="focus-ring relative flex-1 cursor-pointer rounded-5"
                >
                  <span
                    className={`absolute inset-0 rounded-5 transition-colors duration-300 ${
                      hovered === index ? "bg-track/60" : ""
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 left-1/2 w-2.5 -translate-x-1/2 rounded-t-sm bg-mid-green transition-all duration-500 ease-out @[30rem]:w-3 ${
                      hovered === index ? "scale-x-112 brightness-110" : ""
                    }`}
                    style={{ height: `${item.height}%` }}
                  />
                  {hovered === index && (
                    <span className="absolute left-1/2 top-0 z-20 w-max -translate-x-1/2 rounded-5 bg-white px-2 py-1.5 text-center text-[10px] leading-120 shadow-[0_3px_12px_rgba(0,0,0,0.12)]">
                      <span className="font-medium">{item.name}</span>
                      <br />
                      <span className="text-bright-green">
                        {fmt(item.lbs)} {unit}
                      </span>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-1.5 flex justify-between gap-1.5 text-[9px] leading-100 text-body-text @[30rem]:gap-2">
            {data.map((item) => (
              <span key={item.name} className="flex-1 text-center uppercase">
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteSummary;
