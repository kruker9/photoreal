/** What a game can ask when it runs as an application made by `photoreal-desktop`. */
export interface Desktop {
  /** Closes the application. */
  quit(): void;
  /**
   * @internal Starts the program that casts rays on the graphics card, and tells where it listens, or what this computer
   * is missing. Null when the application has no such program. createEngine() asks by itself.
   */
  rays?(): Promise<{ port: number; key: string } | { missing: string } | null>;
}
/** The application around the game, or undefined in a browser. */
export const desktop = (globalThis as { photorealDesktop?: Desktop }).photorealDesktop;
