import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";

export type Ceremony = "Haldi" | "Mehendi" | "Sangeet" | "Wedding" | "Reception";
export type RsvpStatus = "pending" | "confirmed" | "declined";

export interface Guest {
  id: string;
  name: string;
  ceremonies: Ceremony[];
  status: RsvpStatus;
  plusOnes: number;
}

interface GuestsState {
  list: Guest[];
  filterCeremony: Ceremony | "All";
  filterStatus: RsvpStatus | "All";
}

const initialState: GuestsState = {
  list: [
    { id: nanoid(), name: "Priya & Rohit's family", ceremonies: ["Haldi", "Wedding"], status: "confirmed", plusOnes: 2 },
    { id: nanoid(), name: "College friends group", ceremonies: ["Sangeet", "Reception"], status: "pending", plusOnes: 0 },
  ],
  filterCeremony: "All",
  filterStatus: "All",
};

const guestsSlice = createSlice({
  name: "guests",
  initialState,
  reducers: {
    addGuest: {
      reducer(state, action: PayloadAction<Guest>) {
        state.list.push(action.payload);
      },
      prepare(name: string, ceremonies: Ceremony[], plusOnes: number) {
        return {
          payload: { id: nanoid(), name, ceremonies, status: "pending" as RsvpStatus, plusOnes },
        };
      },
    },
    removeGuest(state, action: PayloadAction<string>) {
      state.list = state.list.filter((g) => g.id !== action.payload);
    },
    setStatus(state, action: PayloadAction<{ id: string; status: RsvpStatus }>) {
      const guest = state.list.find((g) => g.id === action.payload.id);
      if (guest) guest.status = action.payload.status;
    },
    setFilterCeremony(state, action: PayloadAction<Ceremony | "All">) {
      state.filterCeremony = action.payload;
    },
    setFilterStatus(state, action: PayloadAction<RsvpStatus | "All">) {
      state.filterStatus = action.payload;
    },
  },
});

export const { addGuest, removeGuest, setStatus, setFilterCeremony, setFilterStatus } = guestsSlice.actions;
export default guestsSlice.reducer;

// Selectors — including a derived/computed one, which is the part worth
// being able to explain: selectSummary doesn't store counts in state,
// it derives them from the guest list on every call.
export const selectFilteredGuests = (state: RootState): Guest[] => {
  const { list, filterCeremony, filterStatus } = state.guests;
  return list.filter((g) => {
    const ceremonyMatch = filterCeremony === "All" || g.ceremonies.includes(filterCeremony);
    const statusMatch = filterStatus === "All" || g.status === filterStatus;
    return ceremonyMatch && statusMatch;
  });
};

export const selectSummary = (state: RootState) => {
  const { list } = state.guests;
  const totalHeads = list.reduce((sum, g) => sum + 1 + g.plusOnes, 0);
  const confirmed = list.filter((g) => g.status === "confirmed").length;
  const pending = list.filter((g) => g.status === "pending").length;
  const declined = list.filter((g) => g.status === "declined").length;
  return { totalHeads, confirmed, pending, declined, totalEntries: list.length };
};
