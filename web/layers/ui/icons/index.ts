import check from "./check.svg?raw"
import chevronDown from "./chevron-down.svg?raw"
import chevronLeft from "./chevron-left.svg?raw"
import chevronRight from "./chevron-right.svg?raw"
import cog from "./cog.svg?raw"

export const icons = { check, "chevron-down": chevronDown, "chevron-left": chevronLeft, "chevron-right": chevronRight, cog }

export type IconName = keyof typeof icons
