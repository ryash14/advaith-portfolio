"use client";

import { createContext, useContext } from "react";

/** Set by <Figure>: lets a reader pause any animated illustration (WCAG 2.2.2). */
export const PlaybackContext = createContext<{ paused: boolean }>({ paused: false });
export const usePlayback = () => useContext(PlaybackContext);
