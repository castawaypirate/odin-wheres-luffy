import { useCallback } from "react";
import gameService from "../services/gameService";
import { toErrors } from "../utils/errors";

export default function useGame() {
  const getCharacters = useCallback(async (signal) => {
    try {
      const response = await gameService.getCharacters({ signal });

      if (response.ok) {
        const result = await response.json();
        return { ok: true, characters: result };
      }

      const status = response.status;
      const errors = await toErrors(response);
      return { ok: false, status, errors };
    } catch (err) {
      if (err.name === "AbortError") return { ok: false, aborted: true };
      console.error(err);
      return {
        ok: false,
        status: 500,
        errors: [{ msg: "Something went wrong" }],
      };
    }
  }, []);

  return { getCharacters };
}
