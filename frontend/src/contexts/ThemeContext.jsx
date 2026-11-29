import { createContext, useContext, useEffect, useReducer } from "react";

//1-conetxt)Create a new context provider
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

//I decided to make a const because we have it in several places
const WINDOW_MATCH_MEDIA = window.matchMedia(
  "(prefers-color-scheme: light)",
).matches;

/*
1-useReducer)Create a intialState
we have to use a function so we get the local storage value and make
the variable with it
*/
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

//2-useReducer)Create reducer function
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

//2-context)Provide the value to the subscriptions
function ThemeContextProvider({ children }) {
  //Variables
  const [{ isLightMode, token, type, notificationsData }, dispatch] =
    useReducer(reducer, undefined, intialState);
  const selectedTypeInverse = type === "primary" ? "secondary" : "primary";

  //Functions
  //3-useReducer)Dispatch an action
  function handleDarkMode(value) {
    dispatch({
      type: "theme/toggleDarkMode",
      payload: value,
    });
  }

  function handleDeleteNotification(id) {
    dispatch({ type: "notification/deleteNotification", payload: id });
  }

  //Responsible for changing the mode after user changed state
  useEffect(
    function () {
      if (isLightMode) {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
      } else {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
      }
    },
    [isLightMode],
  );

  //Change the islightmode in local storage whenever it change in app
  useEffect(() => {
    localStorage.setItem("isLightMode", JSON.stringify(isLightMode));
  }, [isLightMode]);

  return (
    <ThemeProvider.Provider
      value={{
        isLightMode,
        token,
        notificationsData,
        type,
        selectedTypeInverse,
        handleDarkMode,
        handleDeleteNotification,
      }}
    >
      {children}
    </ThemeProvider.Provider>
  );
}

//3-contxt)Subscribe to the context
function useThemeContext() {
  const context = useContext(ThemeProvider);

  if (!context) {
    throw new Error("Components must be used within ThemeContext.");
  }

  return context;
}

export { ThemeContextProvider, useThemeContext };
