import { ArrowUpRightIcon, TriangleUpIcon } from "../common/Icons";

const StatCard = ({ title, value, change, variant = "plain" }) => {
  const filled = variant === "filled";
  return (
    <div
      className={`card flex h-47 flex-col gap-4 p-4! ${
        filled ? "bg-gg1 text-white" : "bg-white"
      }`}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[18px] font-medium tracking-[-4%] xl:leading-6 leading-120 sm:text-[20px]">
          {title}
        </h2>
        <span
          className={`flex h-6 w-6 items-center hover:scale-110 cursor-pointer transition-all duration-300 ease-out justify-center rounded-full ${
            filled ? "bg-white text-dark-green" : "border border-ink text-ink"
          }`}
        >
          <ArrowUpRightIcon />
        </span>
      </div>

      <p className="text-[64px] font-semibold leading-100 tracking-tight">
        {value}
      </p>

      <div className="flex items-center gap-2 whitespace-nowrap text-[12px] leading-100">
        <span
          className={`flex items-center gap-1 rounded-5 border px-1.5 py-0.75 text-[11px] ${
            filled
              ? "border-neon-green text-neon-green"
              : "border-mid-green text-mid-green"
          }`}
        >
          {change}
          <TriangleUpIcon />
        </span>
        <span className={filled ? "text-neon-green" : "text-mid-green"}>
          Increased from last month
        </span>
      </div>
    </div>
  );
};

export default StatCard;
