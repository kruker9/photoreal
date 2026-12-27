/** What a game can ask when it runs as an application made by `photoreal-desktop`. */
export interface Desktop {
  /** Closes the application. */
  quit(): void;
}
/** The application around the game, or undefined in a browser. */
export const desktop = (globalThis as { photorealDesktop?: Desktop }).photorealDesktop;
