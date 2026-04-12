import type { GameState } from "./game";
import { type MoveDirection, tryMove } from "./movement";
import { tryRotate } from "./rotation";

// =============================================================================
// Base types
// =============================================================================

type RepeatKey = "ArrowLeft" | "ArrowRight" | "ArrowDown";
type RotateKey = "ArrowUp" | "z" | "Z";
type HorizontalKey = "ArrowLeft" | "ArrowRight";

type RepeatState = {
  pressed: boolean;
  heldMs: number;
  repeatAccumulatorMs: number;
  lastPressedOrder: number;
};

type RepeatConfig = {
  /** Delayed Auto Shift: Delay before AAR starts */
  dasMs: number;
  /** Auto Repeat Rate: Time between auto moves once DAS has been triggered */
  arrMs: number; //
};

// =============================================================================
// Mappings and configuration
// =============================================================================

const DIRECTION_BY_KEY: Record<RepeatKey, MoveDirection> = {
  ArrowLeft: "left",
  ArrowRight: "right",
  ArrowDown: "down",
};

const REPEAT_CONFIG: Record<RepeatKey, RepeatConfig> = {
  ArrowLeft: { dasMs: 90, arrMs: 40 },
  ArrowRight: { dasMs: 90, arrMs: 40 },
  ArrowDown: { dasMs: 0, arrMs: 35 },
};

const REPEAT_KEYS: RepeatKey[] = ["ArrowLeft", "ArrowRight", "ArrowDown"];

const ROTATE_KEYS = new Set<RotateKey>(["ArrowUp", "z", "Z"]);

// =============================================================================
// Input Controller
// =============================================================================

export type InputController = {
  tick: (deltaMs: number) => void;
  destroy: () => void;
};

// =============================================================================
// Input system construction
// =============================================================================

export function setupInput(getState: () => GameState): InputController {
  const repeatState: Record<RepeatKey, RepeatState> = {
    ArrowLeft: {
      pressed: false,
      heldMs: 0,
      repeatAccumulatorMs: 0,
      lastPressedOrder: 0,
    },
    ArrowRight: {
      pressed: false,
      heldMs: 0,
      repeatAccumulatorMs: 0,
      lastPressedOrder: 0,
    },
    ArrowDown: {
      pressed: false,
      heldMs: 0,
      repeatAccumulatorMs: 0,
      lastPressedOrder: 0,
    },
  };

  let pressOrderCounter = 0;

  // ===========================================================================
  // Base function for running moves
  // ===========================================================================

  function runMove(direction: MoveDirection): void {
    const { board, piece } = getState();
    tryMove(board, piece, direction);
  }

  // ===========================================================================
  // Key press and release handlers
  // ===========================================================================

  function pressKey(key: RepeatKey): void {
    const state = repeatState[key];
    if (state.pressed) {
      return;
    }

    // Set the key as pressed and initialize repeat state
    state.pressed = true;
    state.heldMs = 0;
    state.repeatAccumulatorMs = 0;
    state.lastPressedOrder = ++pressOrderCounter;

    // Run an initial move immediately
    runMove(DIRECTION_BY_KEY[key]);
  }

  function releaseKey(key: RepeatKey): void {
    const state = repeatState[key];

    // Set the key as not pressed and reset repeat state
    state.pressed = false;
    state.heldMs = 0;
    state.repeatAccumulatorMs = 0;
  }

  // ===========================================================================
  // Horizontal key priority logic
  // ===========================================================================

  function getActiveHorizontalKey(): HorizontalKey | null {
    const left = repeatState.ArrowLeft;
    const right = repeatState.ArrowRight;

    // If both are pressed, return the one that was pressed most recently
    if (left.pressed && right.pressed) {
      return left.lastPressedOrder >= right.lastPressedOrder
        ? "ArrowLeft"
        : "ArrowRight";
    }

    if (left.pressed) {
      return "ArrowLeft";
    }

    if (right.pressed) {
      return "ArrowRight";
    }

    return null;
  }

  // ===========================================================================
  // Tick function to be called each frame
  // ===========================================================================

  function tickRepeatKey(key: RepeatKey, deltaMs: number): void {
    const state = repeatState[key];
    if (!state.pressed) {
      return;
    }

    const config = REPEAT_CONFIG[key];

    // Update held time
    const prevHeldMs = state.heldMs;
    const nextHeldMs = prevHeldMs + deltaMs;
    state.heldMs = nextHeldMs;

    // Calculate active time that counts towards repeating, which is held time minus DAS
    const activePrevMs = Math.max(0, prevHeldMs - config.dasMs);
    const activeNextMs = Math.max(0, nextHeldMs - config.dasMs);
    const activeDeltaMs = activeNextMs - activePrevMs;

    // If the key is still in the DAS delay period, do not run any auto moves
    if (activeDeltaMs <= 0) {
      return;
    }

    // Add the active time to the repeat accumulator
    state.repeatAccumulatorMs += activeDeltaMs;

    // Run moves for every full interval of ARR that has passed in the accumulator
    while (state.repeatAccumulatorMs >= config.arrMs) {
      runMove(DIRECTION_BY_KEY[key]);
      state.repeatAccumulatorMs -= config.arrMs;
    }
  }

  // ===========================================================================
  // Event listeners
  // ===========================================================================

  const onKeyDown = (e: KeyboardEvent): void => {
    if (REPEAT_KEYS.includes(e.key as RepeatKey)) {
      e.preventDefault();
      pressKey(e.key as RepeatKey);
      return;
    }

    if (!ROTATE_KEYS.has(e.key as RotateKey)) {
      return;
    }

    // Ignore repeated keydown events for rotation keys
    // to prevent multiple rotations from a single key press
    e.preventDefault();
    if (e.repeat) {
      return;
    }

    const { board, piece } = getState();
    tryRotate(board, piece);
  };

  const onKeyUp = (e: KeyboardEvent): void => {
    if (!REPEAT_KEYS.includes(e.key as RepeatKey)) {
      return;
    }

    e.preventDefault();
    releaseKey(e.key as RepeatKey);
  };

  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("keyup", onKeyUp);

  // ===========================================================================
  // Returned controller object with tick and destroy methods
  // ===========================================================================

  return {
    tick(deltaMs: number): void {
      const horizontalKey = getActiveHorizontalKey();
      if (horizontalKey !== null) {
        tickRepeatKey(horizontalKey, deltaMs);
      }

      tickRepeatKey("ArrowDown", deltaMs);
    },
    destroy(): void {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
    },
  };
}
