import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ComponentType,
  type ReactElement,
} from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "framer-motion";
import SplashScreen from "../shared/SplashScreen";
import Materials from "../features/study/Materials";
import Practice from "../features/practice/Practice";
import Exam from "../features/exam/Exam";
import Coding from "../features/coding/Coding";
import ThemeToggle from "../shared/ThemeToggle";
import { ThemeProvider } from "../shared/theme/ThemeContext";
import ProgressDashboard from "../features/progress/ProgressDashboard";
import { ProgressProvider } from "../features/progress/ProgressContext";
import { springSnappy } from "../shared/motion";

const TABS = {
  Study: Materials,
  Practice,
  "Mock exam": Exam,
  Coding,
} as const;

type TabName = keyof typeof TABS;
const TAB_ORDER = Object.keys(TABS) as TabName[];

const TAB_ICONS: Record<TabName, string> = {
  Study: "▦",
  Practice: "◎",
  "Mock exam": "◷",
  Coding: "</>",
};

interface PillGeometry {
  x: number;
  width: number;
}

interface TabBarProps {
  tab: TabName;
  className: string;
  onSelect: (name: TabName) => void;
}

function TabBar({ tab, className, onSelect }: TabBarProps): ReactElement {
  const [pill, setPill] = useState<PillGeometry | null>(null);
  const tabRefs = useRef(new Map<TabName, HTMLButtonElement>());

  useLayoutEffect(() => {
    const measure = (): void => {
      const el = tabRefs.current.get(tab);
      if (!el || el.offsetWidth === 0) return;
      setPill((prev) =>
        prev && prev.x === el.offsetLeft && prev.width === el.offsetWidth
          ? prev
          : { x: el.offsetLeft, width: el.offsetWidth },
      );
    };
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, [tab]);

  return (
    <nav className={className} aria-label="Sections">
      {pill && (
        <m.span
          className="tab-indicator"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ x: pill.x, width: pill.width, opacity: 1 }}
          transition={springSnappy}
        />
      )}
      {TAB_ORDER.map((name) => {
        const isActive = name === tab;
        return (
          <button
            key={name}
            ref={(el) => {
              if (el) tabRefs.current.set(name, el);
              else tabRefs.current.delete(name);
            }}
            type="button"
            className={isActive ? "tab is-active" : "tab"}
            aria-current={isActive}
            onClick={() => onSelect(name)}
          >
            <span className="tab-label">
              <span className="tab-icon" aria-hidden="true">{TAB_ICONS[name]}</span>
              {name}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

function AppShell(): ReactElement {
  const [tab, setTab] = useState<TabName>("Study");
  const [direction, setDirection] = useState<number>(1);
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const dismissSplash = useCallback((): void => setShowSplash(false), []);

  const selectTab = (name: TabName): void => {
    setDirection(TAB_ORDER.indexOf(name) >= TAB_ORDER.indexOf(tab) ? 1 : -1);
    setTab(name);
  };

  return (
    <div className="app-shell">
      <AnimatePresence>{showSplash && <SplashScreen onDone={dismissSplash} />}</AnimatePresence>
      <header className="app-header glass">
        <div className="navbar">
          <div className="brand">
            <m.span
              className="brand-mark"
              aria-hidden="true"
              whileHover={{ rotate: -8, scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              transition={springSnappy}
            >
              &gt;&gt;&gt;
            </m.span>
            <h1>PyForge</h1>
          </div>
          <TabBar tab={tab} className="tabs tabs-desktop" onSelect={selectTab} />
          <div className="header-actions">
            <ProgressDashboard />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="app-main">
        {(Object.entries(TABS) as [TabName, ComponentType][]).map(
          ([name, View]) => (
            <section
              key={name}
              hidden={name !== tab}
              className={name === tab ? "view-panel is-active" : "view-panel"}
              style={{ "--panel-x": `${direction * 18}px` } as CSSProperties}
            >
              <div className="view-card glass">
                <View />
              </div>
            </section>
          ),
        )}
      </main>
      <TabBar tab={tab} className="tabs tabs-mobile" onSelect={selectTab} />
    </div>
  );
}

export default function App(): ReactElement {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <ProgressProvider>
            <AppShell />
          </ProgressProvider>
        </ThemeProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
