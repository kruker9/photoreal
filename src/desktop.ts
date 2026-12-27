/** What a game can ask when it runs as an application made by `photoreal-desktop`. */
export interface Desktop {
  /** Closes the application. */
  quit(): void;
  /**
   * @internal Starts the program that casts rays on the graphics card, and tells where it listens. Null when this
   * computer cannot. createEngine() asks by itself.
   */
  rays?(): Promise<{ port: number; key: string } | null>;
}
/** The application around the game, or undefined in a browser. */
export const desktop = (globalThis as { photorealDesktop?: Desktop }).photorealDesktop;
