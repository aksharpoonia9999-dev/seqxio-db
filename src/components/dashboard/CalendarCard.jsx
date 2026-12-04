"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icons from "../common/Icons";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const pad = (n) => String(n).padStart(2, "0");
const toKey = (year, month, day) => `${year}-${pad(month + 1)}-${pad(day)}`;

const NoteModal = ({ dateKey, initialNote, onSave, onClose }) => {
  const [text, setText] = useState(initialNote);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-title"
        className="w-full max-w-130 rounded-25 bg-white p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3
            id="note-title"
            className="text-[20px] font-semibold leading-120 text-ink sm:text-[24px]"
          >
            Note for {dateKey}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="focus-ring cursor-pointer shrink-0 rounded-5"
          >
            <Icons icon="closeSquare" className="h-6 w-6" />
          </button>
        </div>

        <label
          htmlFor="note-text"
          className="mt-5 block text-[14px] font-medium leading-100 text-ink"
        >
          Add your note
        </label>
        <textarea
          id="note-text"
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your note here..."
          className="mt-2 h-36 w-full resize-none rounded-15 border border-ink p-3 text-[15px] text-ink outline-none placeholder:text-body-text focus:border-bright-green sm:h-44"
        />

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onClose}
            className="group relative cursor-pointer isolate h-11 overflow-hidden rounded-full border border-dark-green text-[16px] font-semibold text-dark-green transition-shadow duration-500 hover:shadow-[0_0_16px_rgba(21,82,52,0.2)] sm:h-12 focus-ring"
          >
            <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-dark-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-150" />

            <span className="absolute inset-0 z-0 translate-x-[-150%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-[150%]" />

            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
              Cancel
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSave(text.trim())}
            className="group relative cursor-pointer isolate h-11 overflow-hidden rounded-full bg-gg1 text-[16px] font-semibold text-white shadow-[0_0_0_rgba(34,197,94,0)] transition-shadow duration-500 hover:shadow-[0_0_22px_rgba(34,197,94,0.4)] sm:h-12 focus-ring"
          >
            <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-bright-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-150" />

            <span className="absolute inset-0 z-0 translate-x-[-150%] skew-x-[-25deg] bg-linear-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-[150%]" />

            <span className="relative z-10">Save Note</span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

const CalendarCard = () => {
  const [today, setToday] = useState(null);
  const [view, setView] = useState(null); // { year, month }
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerYear, setPickerYear] = useState(0);
  const [activeDate, setActiveDate] = useState(null); // "YYYY-MM-DD"
  const [notes, setNotes] = useState({});
  const pickerRef = useRef(null);

  useEffect(() => {
    const now = new Date();
    setToday({
      year: now.getFullYear(),
      month: now.getMonth(),
      day: now.getDate(),
    });
    setView({ year: now.getFullYear(), month: now.getMonth() });
  }, []);

  useEffect(() => {
    if (!pickerOpen) return;
    const onDown = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setPickerOpen(false);
      }
    };
    const onKey = (e) => e.key === "Escape" && setPickerOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pickerOpen]);

  const closeNote = useCallback(() => setActiveDate(null), []);

  const saveNote = (value) => {
    setNotes((prev) => {
      const next = { ...prev };
      if (value) next[activeDate] = value;
      else delete next[activeDate];
      return next;
    });
    setActiveDate(null);
  };

  if (!view || !today) {
    return (
      <div className="card bg-white p-3.75! xl:min-h-82">
        <h2 className="text-[18px] font-medium leading-100 sm:text-[19px]">
          Calendar
        </h2>
      </div>
    );
  }

  const { year, month } = view;
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const togglePicker = () => {
    setPickerYear(year);
    setPickerOpen((o) => !o);
  };

  const pickMonth = (m) => {
    setView({ year: pickerYear, month: m });
    setPickerOpen(false);
  };

  return (
    <div className="card bg-white p-3.75! xl:min-h-82">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[18px] font-medium leading-100 sm:text-[19px]">
          Calendar
        </h2>

        <div className="relative" ref={pickerRef}>
          <button
            type="button"
            onClick={togglePicker}
            aria-haspopup="true"
            aria-expanded={pickerOpen}
            className="focus-ring flex items-center gap-1.5 rounded-5 text-[17px] font-medium leading-100 sm:text-[18px]"
          >
            {MONTHS[month]} {year}
            <Icons
              icon="chevronDown"
              className={`h-4 w-4 transition-transform ${pickerOpen ? "rotate-180" : ""}`}
            />
          </button>

          {pickerOpen && (
            <div className="absolute right-0 top-full z-20 mt-2 w-65 max-w-[85vw] rounded-15 border border-line bg-white p-3 shadow-lg">
              <div className="mb-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setPickerYear((y) => y - 1)}
                  aria-label="Previous year"
                  className="focus-ring flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-200"
                >
                  <Icons icon="chevronLeft" />
                </button>
                <span className="text-[16px] font-semibold">{pickerYear}</span>
                <button
                  type="button"
                  onClick={() => setPickerYear((y) => y + 1)}
                  aria-label="Next year"
                  className="focus-ring flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-200"
                >
                  <Icons icon="chevronRight" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {MONTHS.map((name, m) => {
                  const isViewed = m === month && pickerYear === year;
                  const isNow = m === today.month && pickerYear === today.year;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => pickMonth(m)}
                      className={`focus-ring h-9 rounded-10 text-[14px] transition-colors ${
                        isViewed
                          ? "bg-dark-green font-medium text-white"
                          : isNow
                            ? "border border-dark-green text-dark-green hover:bg-gray-200"
                            : "text-body-text hover:bg-gray-200"
                      }`}
                    >
                      {name.slice(0, 3)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-15 border border-line px-1.5 py-3 sm:px-3">
        <div className="grid grid-cols-7 text-center text-[13px] leading-100 text-body-text sm:text-[14px]">
          {WEEKDAYS.map((d, i) => (
            <span key={i} className="pb-2">
              {d}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-1 text-center text-[14px] leading-100 sm:text-[15px]">
          {cells.map((day, i) => {
            if (day === null) return <span key={`blank-${i}`} />;

            const key = toKey(year, month, day);
            const isToday =
              day === today.day && month === today.month && year === today.year;
            const hasNote = Boolean(notes[key]);

            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveDate(key)}
                aria-label={`${day} ${MONTHS[month]} ${year}${isToday ? ", today" : ""}${hasNote ? ", has a note" : ""}`}
                aria-current={isToday ? "date" : undefined}
                className={`focus-ring relative mx-auto flex h-8 w-8 items-center justify-center rounded-full transition-colors sm:h-9 sm:w-9 ${
                  isToday
                    ? "bg-dark-green font-semibold text-white"
                    : "text-body-text hover:bg-gray-200"
                }`}
              >
                {day}
                {hasNote && (
                  <span
                    className={`absolute bottom-1 h-1 w-1 rounded-full ${
                      isToday ? "bg-white" : "bg-bright-green"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {activeDate && (
        <NoteModal
          dateKey={activeDate}
          initialNote={notes[activeDate] ?? ""}
          onSave={saveNote}
          onClose={closeNote}
        />
      )}
    </div>
  );
};

export default CalendarCard;
