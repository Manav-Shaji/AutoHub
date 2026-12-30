import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import cars from "../data/cars.js";
import carsReducer from "./carsSlice.js";
import enquiriesReducer from "./enquiriesSlice.js";

const USER_STORAGE_KEY = "autohub-user-state";
const SESSION_STORAGE_KEY = "autohub-user";
const CARS_STORAGE_KEY = "autohub-cars";
const ENQUIRIES_STORAGE_KEY = "autohub-enquiries";
const LEGACY_FAVOURITES_KEY = "autohub-favourites";
const LEGACY_COMPARE_KEY = "autohub-compare";

export function loadFromStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}
// Keep only existing, unique car IDs and enforce the three-car compare limit.
function getValidCompareIds(savedIds, cars) {
  const validIds = [];

  for (const carId of savedIds) {
    const carExists = cars.some((car) => car.id === carId);
    if (carExists && !validIds.includes(carId)) {
      validIds.push(carId);
    }
  }

  return validIds.slice(0, 3);
}

// Restore account lists and comparison preferences saved by older versions.
const savedUserState = loadFromStorage(USER_STORAGE_KEY, {
  accounts: [], favoritesByUser: {}, compareByUser: {},
});
const initialCars = loadFromStorage(CARS_STORAGE_KEY, cars);
const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
const account = savedUserState.accounts.find((savedAccount) => savedAccount.email === savedEmail);
const favoritesByUser = {
  ...(savedUserState.favoritesByUser || {}),
  guest: savedUserState.favoritesByUser?.guest || loadFromStorage(LEGACY_FAVOURITES_KEY, []),
};
const compareByUser = {};
const savedComparisons = savedUserState.compareByUser || {};

for (const email in savedComparisons) {
  compareByUser[email] = getValidCompareIds(savedComparisons[email], initialCars);
}

if (!compareByUser.guest) {
  const legacyCompareIds = loadFromStorage(LEGACY_COMPARE_KEY, []);
  compareByUser.guest = getValidCompareIds(legacyCompareIds, initialCars);
}

const initialUserState = {
  ...savedUserState,
  accounts: (savedUserState.accounts || []).map((savedAccount) => ({
    ...savedAccount,
    status: savedAccount.status === "Inactive" ? "Inactive" : "Active",
  })),
  currentUser:
    account && account.status !== "Inactive"
      ? {
          name: account.name,
          email: account.email,
          role: account.role || "user",
          status: account.status || "Active",
        }
      : null,
  favoritesByUser,
  compareByUser,
};
const store = configureStore({
  reducer: { theme: themeReducer, user: userReducer, cars: carsReducer, enquiries: enquiriesReducer },
  preloadedState: {
    user: initialUserState,
    cars: initialCars,
    enquiries: loadFromStorage(ENQUIRIES_STORAGE_KEY, []),
  },
});
let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;
// Save only the data that changed after an action.
let previousState = null;

store.subscribe(() => {
  const state = store.getState();
  const { mode } = state.theme;
  const { accounts, currentUser, favoritesByUser, compareByUser } = state.user;

  if (state.theme !== previousState?.theme) {
    localStorage.setItem("autohub-theme", mode);
  }
  if (state.cars !== previousState?.cars) {
    localStorage.setItem(CARS_STORAGE_KEY, JSON.stringify(state.cars));
  }
  if (state.enquiries !== previousState?.enquiries) {
    localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(state.enquiries));
  }
  if (state.user !== previousState?.user) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify({ accounts, favoritesByUser, compareByUser }));
    if (currentUser) {
      localStorage.setItem(SESSION_STORAGE_KEY, currentUser.email);
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }
  previousState = state;

  if (mode !== currentTheme) {
    currentTheme = mode;
    document.documentElement.dataset.theme = mode;
  }
});

export default store;
