import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

// Everything is kept in the visitor's browser only. Nothing is sent anywhere.
const KEYS = {
  saved: "tripcore:saved-products",
  compare: "tripcore:compare",
  submissions: "tripcore:submissions",
};

export const MAX_COMPARE = 4;

const read = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable (private mode, blocked). The UI still works for this visit.
  }
};

const usePersisted = (key, fallback) => {
  const [value, setValue] = useState(() => read(key, fallback));
  useEffect(() => write(key, value), [key, value]);
  return [value, setValue];
};

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [saved, setSaved] = usePersisted(KEYS.saved, []);
  const [compare, setCompare] = usePersisted(KEYS.compare, []);
  const [submissions, setSubmissions] = usePersisted(KEYS.submissions, []);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message) => {
    setToast({ message, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleSaved = useCallback(
    (slug) => {
      setSaved((list) => {
        const has = list.includes(slug);
        notify(has ? "Removed from your shortlist" : "Saved to your shortlist");
        return has ? list.filter((s) => s !== slug) : [...list, slug];
      });
    },
    [setSaved, notify]
  );

  const toggleCompare = useCallback(
    (slug) => {
      setCompare((list) => {
        if (list.includes(slug)) return list.filter((s) => s !== slug);
        if (list.length >= MAX_COMPARE) {
          notify(`You can compare up to ${MAX_COMPARE} products at a time`);
          return list;
        }
        return [...list, slug];
      });
    },
    [setCompare, notify]
  );

  const addSubmission = useCallback(
    (type, data) => {
      const entry = { id: crypto.randomUUID?.() ?? String(Date.now()), type, data, createdAt: new Date().toISOString() };
      setSubmissions((list) => [...list, entry]);
      return entry;
    },
    [setSubmissions]
  );

  const value = useMemo(
    () => ({
      saved,
      toggleSaved,
      isSaved: (slug) => saved.includes(slug),
      compare,
      setCompare,
      toggleCompare,
      isComparing: (slug) => compare.includes(slug),
      clearCompare: () => setCompare([]),
      submissions,
      addSubmission,
      toast,
      notify,
    }),
    [saved, toggleSaved, compare, setCompare, toggleCompare, submissions, addSubmission, toast, notify]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
