// One .svg per icon, drawn on a 24x24 grid and coloured with currentColor.
// The build rejects any icon whose viewBox is not "0 0 24 24".
import cog from "./cog.svg?raw"

export const icons = { cog }

export type IconName = keyof typeof icons
