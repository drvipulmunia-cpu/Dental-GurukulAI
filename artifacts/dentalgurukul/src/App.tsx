import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { UserProvider } from "@/context/UserContext";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Onboarding from "./pages/Onboarding";
import Home from "./pages/Home";
import Subjects from "./pages/Subjects";
import Topic from "./pages/Topic";
import Quiz from "./pages/Quiz";
import Flashcards from "./pages/Flashcards";
import Tests from "./pages/Tests";
import MixedQuiz from "./pages/MixedQuiz";
import AiTutor from "./pages/AiTutor";
import VivaSession from "./pages/VivaSession";
import ProgressDashboard from "./pages/Progress";
import SubjectTest from "./pages/SubjectTest";
import NeetMDS from "./pages/NeetMDS";
import BDSYears from "./pages/BDSYears";
import { AppLayout } from "./components/layout/AppLayout";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/onboarding" component={Onboarding} />
      
      <Route path="/home" component={Home} />
      <Route path="/subjects" component={Subjects} />
      <Route path="/topic/:subjectSlug/:topicSlug" component={Topic} />
      <Route path="/quiz/mixed" component={MixedQuiz} />
      <Route path="/quiz/:subjectSlug/:topicSlug/:type" component={Quiz} />
      <Route path="/flashcards/:subjectSlug/:topicSlug" component={Flashcards} />
      <Route path="/tests" component={Tests} />
      <Route path="/ai-tutor" component={AiTutor} />
      <Route path="/viva" component={VivaSession} />
      <Route path="/progress" component={ProgressDashboard} />
      <Route path="/subject-test" component={SubjectTest} />
      <Route path="/neet-mds" component={NeetMDS} />
      <Route path="/bds-years" component={BDSYears} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <UserProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <AppLayout>
              <Router />
            </AppLayout>
          </WouterRouter>
          <Toaster />
        </UserProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
