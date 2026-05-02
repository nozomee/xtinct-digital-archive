import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Switch, Route } from "wouter";
import NavBar from "@/components/NavBar";
import ProgressBar from "@/components/ProgressBar";
import HeroSection from "@/components/sections/HeroSection";
import TimelineSection from "@/components/sections/TimelineSection";
import HallOfFame from "@/components/sections/HallOfFame";
import ComparisonSection from "@/components/sections/ComparisonSection";
import QuizSection from "@/components/sections/QuizSection";
import CommunityArchive from "@/components/sections/CommunityArchive";
import BrowserTimelineSection from "@/components/sections/BrowserTimelineSection";
import SpeedArchiveSection from "@/components/sections/SpeedArchiveSection";
import FooterSection from "@/components/sections/FooterSection";
import HallOfFamePage from "@/pages/HallOfFamePage";
import GlossaryPage from "@/pages/GlossaryPage";

const queryClient = new QueryClient();

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ProgressBar />
      <NavBar />
      <HeroSection />
      <TimelineSection />
      <HallOfFame />
      <ComparisonSection />
      <QuizSection />
      <CommunityArchive />
      <BrowserTimelineSection />
      <SpeedArchiveSection />
      <FooterSection />
    </div>
  );
}

function MainApp() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <Switch>
      <Route path="/hall-of-fame" component={HallOfFamePage} />
      <Route path="/glossary" component={GlossaryPage} />
      <Route component={HomePage} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MainApp />
    </QueryClientProvider>
  );
}
