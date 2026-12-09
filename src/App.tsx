import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AiAutomationLanding from "./pages/AiAutomationLanding";
import Privacy from "./pages/Privacy";
import Setup from "./pages/Setup";
/* Guide pages carry all guide content: loaded only when someone opens /free. */
const FreeIndex = lazy(() => import("./pages/FreeIndex"));
const FreeGuide = lazy(() => import("./pages/FreeGuide"));
import NotFound from "./pages/NotFound";
import CookieConsent from "@/components/CookieConsent";
import { captureAttribution } from "@/lib/attribution";
import { startAnalytics, trackScrollQuartiles } from "@/lib/analytics";
import { scrollToHashOnLoad } from "@/lib/hashScroll";

const queryClient = new QueryClient();

/* First touch is recorded once, before anything renders. */
captureAttribution();

/* Returning visitors who already accepted: start without waiting for the
   banner, which will not show again. Both calls are no-ops without consent. */
startAnalytics();

const App = () => {
  useEffect(() => trackScrollQuartiles(), []);
  useEffect(() => scrollToHashOnLoad(), []);

  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* Destination for /mkt reels and LinkedIn case-study posts. */}
          <Route path="/ai-automation" element={<AiAutomationLanding />} />
          <Route path="/ai" element={<AiAutomationLanding />} />
          {/* Homepage opened at the audit form (hashScroll.ts scrolls there). */}
          <Route path="/audit" element={<Index />} />
          <Route path="/setup" element={<Setup />} />
          <Route path="/privacy" element={<Privacy />} />
          {/* Reel keyword guides: the IG DM links to /free/<keyword>. */}
          <Route path="/free" element={<Suspense fallback={null}><FreeIndex /></Suspense>} />
          <Route path="/free/:slug" element={<Suspense fallback={null}><FreeGuide /></Suspense>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <CookieConsent />
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
