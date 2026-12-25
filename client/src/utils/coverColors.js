// The colour values are in scss/_base.scss.
export const COVER_COLORS = ['blue', 'teal', 'coral', 'plum', 'forest', 'slate']

export const coverClass = (color) => `cover-${COVER_COLORS.includes(color) ? color : 'blue'}`
