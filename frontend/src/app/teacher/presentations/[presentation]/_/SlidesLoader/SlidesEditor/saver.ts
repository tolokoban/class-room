/**
 * - `pending`: there are changes, they will be saved soon;
 * - `error`: the last save failed, it will be tried again;
 * - `conflict`: the slides have been changed in another tab, nothing is saved anymore.
 */
export type SaveState = "saved" | "pending" | "saving" | "error" | "conflict";

export interface SlidesSaverOptions<Payload> {
  /** Revision of the slides when the editor is opened. */
  revision: number;
  /** @returns The new revision. */
  save(revision: number, payload: Payload): Promise<number>;
  /** Is it the error of a save refused because the slides have been changed elsewhere? */
  isConflict(error: unknown): boolean;
  onStateChange(state: SaveState): void;
  /** Time (in ms) between the last change and the save. */
  delay?: number;
  /** Time (in ms) before trying again after an error. */
  retryDelay?: number;
}

/**
 * Automatic save of the slides (`Payload` is what is saved at once): shortly after the last
 * change, one request at a time (each one needs the revision returned by the previous one),
 * and again after an error.
 * Nothing is ever dropped: `unsaved` holds the last payload until it is saved.
 */
export class SlidesSaver<Payload> {
  private next: Payload | null = null;
  private sending: Payload | null = null;
  private running: Promise<void> | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private state: SaveState = "saved";
  private currentRevision: number;

  constructor(private readonly options: SlidesSaverOptions<Payload>) {
    this.currentRevision = options.revision;
  }

  /** What is not saved yet, or `null`. */
  get unsaved(): Payload | null {
    return this.next ?? this.sending;
  }

  /** Last revision known by the backend. */
  get revision(): number {
    return this.currentRevision;
  }

  update(payload: Payload) {
    this.next = payload;
    if (this.state === "conflict") return;

    if (!this.running) this.setState("pending");
    this.schedule(this.options.delay ?? 1000);
  }

  /** Save the changes immediately. It never rejects: after an error, the changes stay `unsaved`. */
  async flush(): Promise<void> {
    if (this.running) await this.running;
    while (this.next && this.state !== "conflict") {
      await this.run();
      if (this.state === "error") return;
    }
  }

  /** Forget the changes that are not saved. */
  discard() {
    clearTimeout(this.timer);
    this.next = null;
  }

  private schedule(delay: number) {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.flush(), delay);
  }

  private run(): Promise<void> {
    clearTimeout(this.timer);
    this.running ??= this.send().finally(() => {
      this.running = null;
    });
    return this.running;
  }

  private async send(): Promise<void> {
    const slides = this.next;
    if (!slides) return;

    this.next = null;
    this.sending = slides;
    this.setState("saving");
    try {
      this.currentRevision = await this.options.save(this.currentRevision, slides);
      this.sending = null;
      this.setState(this.next ? "pending" : "saved");
    } catch (error) {
      this.sending = null;
      this.next ??= slides;
      if (this.options.isConflict(error)) {
        this.setState("conflict");
        return;
      }
      this.setState("error");
      this.schedule(this.options.retryDelay ?? 5000);
    }
  }

  private setState(state: SaveState) {
    this.state = state;
    this.options.onStateChange(state);
  }
}
