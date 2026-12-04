"use client";

import DashHeader from "./DashHeader";
import StatCard from "./StatCard";
import WasteSummary from "./WasteSummary";
import ProjectProgress from "./ProjectProgress";
import InteractiveMap from "./InteractiveMap";
import Roads from "./Roads";
import CalendarCard from "./CalendarCard";
import RecentPhotos from "./RecentPhotos";
import TimeTracker from "./TimeTracker";

const AllDashboard = () => (
  <>
    <DashHeader />

    <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4 xl:h-47">
      <StatCard title="Total Projects" value="24" change="5" variant="filled" />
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
  </>
);

export default AllDashboard;
