import { createContext, useContext, type ReactNode } from "react";

/**
 * Host-owned file-icon preference for the built-in sidebar rows.
 *
 * The files pane is a bundled extension consuming the public pane props, so the
 * preference deliberately stays an internal rendering context rather than a
 * one-off field on the extension API. Custom panes ignore it; the bundled rows
 * opt in through `useFileIconsEnabled`.
 */
const FileIconPreferenceContext = createContext(false);

/** Provide the live View → File icons preference to host-rendered sidebar rows. */
export function FileIconPreferenceProvider({
  enabled,
  children,
}: {
  enabled: boolean;
  children: ReactNode;
}) {
  return (
    <FileIconPreferenceContext.Provider value={enabled}>
      {children}
    </FileIconPreferenceContext.Provider>
  );
}

/** Read whether the host is currently drawing Nerd Font file and folder icons. */
export function useFileIconsEnabled() {
  return useContext(FileIconPreferenceContext);
}
