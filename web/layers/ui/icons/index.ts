// One .svg per icon, drawn on a 24x24 grid and coloured with currentColor.
// The build rejects any icon whose viewBox is not "0 0 24 24".
import chevronDown from "./chevron-down.svg?raw"
import chevronLeft from "./chevron-left.svg?raw"
import chevronRight from "./chevron-right.svg?raw"
import cog from "./cog.svg?raw"

export const icons = { "chevron-down": chevronDown, "chevron-left": chevronLeft, "chevron-right": chevronRight, cog }

export type IconName = keyof typeof icons
