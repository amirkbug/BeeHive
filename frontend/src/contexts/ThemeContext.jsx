import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

// 1- Context: Create a new context
export const ThemeProvider = createContext();

const tempNotifications = [
  {
    id: 1,
    type: "success",
    icon: "check-circle",
    title: "Data Source Connected Successfully",
    description:
      "Your data source has been connected successfully. BeeHive is now syncing your data and updating your dashboard metrics.",
  },
  {
    id: 2,
    type: "warning",
    icon: "danger-triangle",
    title: "KPI Threshold Almost Reached",
    description:
      "Your monthly revenue is approaching its target limit. Review your performance metrics to stay on track.",
  },
  {
    id: 3,
    type: "destructive",
    icon: "close-circle",
    title: "Data Source Connection Lost",
    description:
      "BeeHive can no longer retrieve data from this source. Check your connection settings and reconnect to resume data synchronization.",
  },
];

// Shared system preference
const WINDOW_MATCH_MEDIA = window.matchMedia(
  "(prefers-color-scheme: light)",
).matches;

// 2- useReducer: Create initial state
function intialState() {
  const isLightModeLocal = localStorage.getItem("isLightMode");

  const isLightMode =
    isLightModeLocal === null
      ? WINDOW_MATCH_MEDIA
      : JSON.parse(isLightModeLocal);

  return {
    isLightMode,
    token: "md",
    type: isLightMode ? "primary" : "secondary",
    notificationsData: tempNotifications,
  };
}

// 3- useReducer: Create reducer
function reducer(state, action) {
  switch (action.type) {
    case "theme/toggleDarkMode":
      return {
        ...state,
        isLightMode: action.payload,
        type: action.payload ? "primary" : "secondary",
      };

    case "notification/deleteNotification":
      return {
        ...state,
        notificationsData: state.notificationsData.filter(
          (notification) => notification.id !== action.payload,
        ),
      };

    default:
      throw new Error("Unknown action.");
  }
}

// 4- Context: Provide values to subscribers
function ThemeContextProvider({ children }) {
  const [{ isLightMode, token, type, notificationsData }, dispatch] =
    useReducer(reducer, undefined, intialState);

  const selectedTypeInverse = type === "primary" ? "secondary" : "primary";

  // Handlers
  const handleDarkMode = useCallback((value) => {
    dispatch({
      type: "theme/toggleDarkMode",
      payload: value,
    });
  }, []);

  const handleDeleteNotification = useCallback((id) => {
    dispatch({
      type: "notification/deleteNotification",
      payload: id,
    });
  }, []);

  // Update document theme
  useEffect(() => {
    document.documentElement.classList.toggle("light", isLightMode);
    document.documentElement.classList.toggle("dark", !isLightMode);
  }, [isLightMode]);

  // Persist theme preference
  useEffect(() => {
    localStorage.setItem("isLightMode", JSON.stringify(isLightMode));
  }, [isLightMode]);

  // Context value
  const contextValue = useMemo(
    () => ({
      isLightMode,
      token,
      notificationsData,
      type,
      selectedTypeInverse,
      handleDarkMode,
      handleDeleteNotification,
    }),
    [
      isLightMode,
      token,
      notificationsData,
      type,
      selectedTypeInverse,
      handleDarkMode,
      handleDeleteNotification,
    ],
  );

  return (
    <ThemeProvider.Provider value={contextValue}>
      {children}
    </ThemeProvider.Provider>
  );
}

// 5- Context: Subscribe to context
function useThemeContext() {
  const context = useContext(ThemeProvider);

  if (!context) {
    throw new Error("Components must be used within ThemeContextProvider.");
  }

  return context;
}

export { ThemeContextProvider, useThemeContext };
