import { create } from "zustand";
import { persist } from "zustand/middleware";

export const MAX_TEAM = 6;

export const useTeamStore = create(
  persist(
    (set) => ({
      team: [],

      add: (pokemon) =>
        set((state) => {
          const alreadyIn = state.team.some((p) => p.id === pokemon.id);
          if (alreadyIn || state.team.length >= MAX_TEAM) return state;
          return {
            team: [
              ...state.team,
              { id: pokemon.id, name: pokemon.name, image: pokemon.image },
            ],
          };
        }),

      remove: (id) =>
        set((state) => ({ team: state.team.filter((p) => p.id !== id) })),
    }),
    { name: "pokedex-team" } 
  )
);