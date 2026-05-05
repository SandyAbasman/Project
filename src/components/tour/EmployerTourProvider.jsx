import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useLocation, useNavigate } from "react-router";
import WelcomeTourModal from "./WelcomeTourModal";
import { runEmployerDriverTour } from "./employerTourDriver";
import {
  isEmployerTourDone,
  markEmployerTourDone,
} from "./tour-targets";

const EmployerTourContext = createContext(null);

export function EmployerTourProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  const replayTour = useCallback(() => {
    setWelcomeOpen(true);
  }, []);

  const skipWelcome = useCallback(() => {
    markEmployerTourDone();
    setWelcomeOpen(false);
  }, []);

  const closeWelcome = useCallback(() => {
    markEmployerTourDone();
    setWelcomeOpen(false);
  }, []);

  const startTourFromWelcome = useCallback(async () => {
    setWelcomeOpen(false);
    if (location.pathname !== "/employer/dashboard") {
      navigate("/employer/dashboard");
      await new Promise((r) => setTimeout(r, 350));
    }
    await new Promise((r) => requestAnimationFrame(() => r()));
    await runEmployerDriverTour({
      navigate,
      onComplete: ({ completedByDone } = {}) => {
        markEmployerTourDone();
        if (completedByDone) {
          navigate("/employer/dashboard", { replace: true });
        }
      },
    });
  }, [location.pathname, navigate]);

  const requestInitialWelcomeIfNeeded = useCallback(() => {
    if (!isEmployerTourDone()) {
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
    <EmployerTourContext.Provider value={value}>
      {children}
      <WelcomeTourModal
        open={welcomeOpen}
        onSkip={skipWelcome}
        onStart={startTourFromWelcome}
        onClose={closeWelcome}
        titleId="employer-tour-welcome-title"
      />
    </EmployerTourContext.Provider>
  );
}

export function useEmployerTour() {
  const ctx = useContext(EmployerTourContext);
  if (!ctx) {
    throw new Error("useEmployerTour must be used within EmployerTourProvider");
  }
  return ctx;
}
