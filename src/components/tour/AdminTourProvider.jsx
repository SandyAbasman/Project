import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useLocation, useNavigate } from "react-router";
import WelcomeTourModal from "./WelcomeTourModal";
import { runAdminDriverTour } from "./adminTourDriver";
import { isAdminTourDone, markAdminTourDone } from "./tour-targets";

const AdminTourContext = createContext(null);

export function AdminTourProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  const replayTour = useCallback(() => {
    setWelcomeOpen(true);
  }, []);

  const skipWelcome = useCallback(() => {
    markAdminTourDone();
    setWelcomeOpen(false);
  }, []);

  const closeWelcome = useCallback(() => {
    markAdminTourDone();
    setWelcomeOpen(false);
  }, []);

  const startTourFromWelcome = useCallback(async () => {
    setWelcomeOpen(false);
    if (location.pathname !== "/admin/dashboard") {
      navigate("/admin/dashboard");
      await new Promise((r) => setTimeout(r, 350));
    }
    await new Promise((r) => requestAnimationFrame(() => r()));
    await runAdminDriverTour({
      navigate,
      onComplete: ({ completedByDone } = {}) => {
        markAdminTourDone();
        if (completedByDone) {
          navigate("/admin/dashboard", { replace: true });
        }
      },
    });
  }, [location.pathname, navigate]);

  const requestInitialWelcomeIfNeeded = useCallback(() => {
    if (!isAdminTourDone()) {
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
    <AdminTourContext.Provider value={value}>
      {children}
      <WelcomeTourModal
        open={welcomeOpen}
        onSkip={skipWelcome}
        onStart={startTourFromWelcome}
        onClose={closeWelcome}
        titleId="admin-tour-welcome-title"
        title="Welcome to Uwa Admin"
        description="Would you like a quick tour? We’ll walk through key admin tools and navigation."
      />
    </AdminTourContext.Provider>
  );
}

export function useAdminTour() {
  const ctx = useContext(AdminTourContext);
  if (!ctx) {
    throw new Error("useAdminTour must be used within AdminTourProvider");
  }
  return ctx;
}
