import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useLocation, useNavigate } from "react-router";
import WelcomeTourModal from "./WelcomeTourModal";
import { runEmployeeDriverTour } from "./employeeTourDriver";
import {
  isEmployeeTourDone,
  markEmployeeTourDone,
} from "./tour-targets";

const EmployeeTourContext = createContext(null);

export function EmployeeTourProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  const replayTour = useCallback(() => {
    setWelcomeOpen(true);
  }, []);

  const skipWelcome = useCallback(() => {
    markEmployeeTourDone();
    setWelcomeOpen(false);
  }, []);

  const closeWelcome = useCallback(() => {
    markEmployeeTourDone();
    setWelcomeOpen(false);
  }, []);

  const startTourFromWelcome = useCallback(async () => {
    setWelcomeOpen(false);
    if (location.pathname !== "/employee/dashboard") {
      navigate("/employee/dashboard");
      await new Promise((r) => setTimeout(r, 350));
    }
    await new Promise((r) => requestAnimationFrame(() => r()));
    await runEmployeeDriverTour({
      navigate,
      onComplete: ({ completedByDone } = {}) => {
        markEmployeeTourDone();
        if (completedByDone) {
          navigate("/employee/dashboard", { replace: true });
        }
      },
    });
  }, [location.pathname, navigate]);

  const requestInitialWelcomeIfNeeded = useCallback(() => {
    if (!isEmployeeTourDone()) {
      setWelcomeOpen(true);
    }
  }, []);

  const value = useMemo(
    () => ({
      replayTour,
      skipWelcome,
      closeWelcome,
      startTourFromWelcome,
      requestInitialWelcomeIfNeeded,
    }),
    [
      replayTour,
      skipWelcome,
      closeWelcome,
      startTourFromWelcome,
      requestInitialWelcomeIfNeeded,
    ],
  );

  return (
    <EmployeeTourContext.Provider value={value}>
      {children}
      <WelcomeTourModal
        open={welcomeOpen}
        onSkip={skipWelcome}
        onStart={startTourFromWelcome}
        onClose={closeWelcome}
        titleId="employee-tour-welcome-title"
        title="Welcome to Uwa"
        description={
          "Would you like a quick tour? We will walk through jobs, applications, alerts, portfolio, and payments — then highlight key areas on your dashboard."
        }
      />
    </EmployeeTourContext.Provider>
  );
}

export function useEmployeeTour() {
  const ctx = useContext(EmployeeTourContext);
  if (!ctx) {
    throw new Error("useEmployeeTour must be used within EmployeeTourProvider");
  }
  return ctx;
}
