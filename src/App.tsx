import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Contact from "@/pages/Contact";
import Operations from "@/pages/Operations";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Navbar from "@/components/Navbar";
import OpsNavbar from "@/components/OpsNavbar";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { useScrollingClass } from "@/hooks/use-scrolling-class";

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  return null;
}

function Router() {
  const [location] = useLocation();
  const isOpsRoute = location === "/operations";

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      {isOpsRoute ? <OpsNavbar /> : <Navbar />}
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/contact" component={Contact} />
          <Route path="/privacy" component={PrivacyPolicy} />
          <Route path="/operations" component={Operations} />
          <Route component={NotFound} />
        </Switch>
      </main>
      {!isOpsRoute && <Footer />}
    </div>
  );
}

function App() {
  useScrollingClass();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
