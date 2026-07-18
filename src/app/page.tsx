import { StreamingApp } from "@/components/StreamingApp";
import { SiteTracker } from "@/components/analytics/SiteTracker";

export default function Home() {
  return (
    <>
      <SiteTracker />
      <StreamingApp />
    </>
  );
}
