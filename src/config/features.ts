/**
 * Feature flags for optional global UI touches.
 * Set a flag to `true` to re-enable the feature.
 */
export const features = {
  /** Fixed bottom-left REC dot, scroll timecode, and live IST clock HUD */
  showRecTimecode: false,
  /** Fixed bottom-right SOUND OFF/ON toggle and ambient audio player */
  showAmbientSound: false,
  /** Mobile MENU toggle button + dropdown in TopNav (when false, links remain inline) */
  showMobileMenuButton: false,
  /** Logo wordmark in TopNav (when false, displays the top-left tagline instead) */
  showHeaderLogo: false,
  /** Pinned Films section below Experience (hidden by default to match inspo page flow) */
  showFilms: false,
  /** Photography grid section below Films (hidden by default to match inspo page flow) */
  showPhotography: false,
} as const;
