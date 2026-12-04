"use client";

import { useState } from "react";
import SideBar from "../common/SideBar";
import NavBar from "../common/NavBar";
import DashHeader from "./DashHeader";
import StatCard from "./StatCard";
import WasteSummary from "./WasteSummary";
import ProjectProgress from "./ProjectProgress";
import InteractiveMap from "./InteractiveMap";
import Roads from "./Roads";
import CalendarCard from "./CalendarCard";
import RecentPhotos from "./RecentPhotos";
import TimeTracker from "./TimeTracker";

const AllDashboard = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex flex-1 items-start gap-4 py-3 px-4">
      <SideBar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex h-[calc(100dvh-2rem)] min-w-0 flex-1 flex-col">
        <NavBar onMenuClick={() => setMenuOpen(true)} />

        <main className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain rounded-30 bg-custom-gray p-4 sm:pb-6 sm:px-6 sm:pt-8 *:shrink-0">
          <DashHeader />

          <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4 xl:h-47">
            <StatCard
              title="Total Projects"
              value="24"
              change="5"
              variant="filled"
            />
            <StatCard title="Ended Projects" value="10" change="6" />
            <WasteSummary />
          </section>

          <section className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(220px,24%)]">
            <div className="grid mt-3 grid-cols-1 gap-x-3.5 gap-y-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <ProjectProgress />
              <InteractiveMap />
              <CalendarCard />
              <RecentPhotos />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:flex xl:flex-col">
              <div className="xl:flex-1 mt-3">
                <Roads />
              </div>
              <TimeTracker />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AllDashboard;
