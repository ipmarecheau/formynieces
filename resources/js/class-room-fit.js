// ZM-08 live audit fix — size the Zoom view so the whole meeting (Zoom's header, the speaker tile,
// her own tile and the Mute / Video / Leave bar) fits the space above the fold. Zoom only takes a
// tile size, and in speaker view it stacks a second same-size tile under the first, so we measure
// what it drew and solve for the tile height. Pure maths, no DOM: tests/Browser/ZoomClassFitBrowserTest.php.

const RATIO = 9 / 16;
const MIN_HEIGHT = 60;

/**
 * @param {{width: number, height: number}} size      the tile size Zoom drew with
 * @param {number} drawn                               the height Zoom's whole view came out at
 * @param {number} room                                the height available for it
 * @param {number} maxWidth                            the stage's inner width
 * @param {?{height: number, drawn: number}} previous  the last size/measure pair, to learn Zoom's chrome
 * @returns {?{width: number, height: number}}          the next tile size, or null when it already fits
 */
export function nextVideoSize(size, drawn, room, maxWidth, previous = null) {
    const widest = { width: Math.floor(maxWidth), height: Math.round(Math.floor(maxWidth) * RATIO) };
    const fits = drawn <= room + 2;

    if (fits && size.width <= widest.width && (size.width >= widest.width || room - drawn < 24)) {
        return null;
    }

    let height;
    const perPixel = previous && previous.height !== size.height ? (drawn - previous.drawn) / (size.height - previous.height) : 0;

    if (perPixel > 0.5 && perPixel < 4) { // outside this, Zoom had not redrawn yet — ignore the pair
        // Two measurements: drawn = chrome + perPixel × tile height. Solve for the height that fills the room.
        const chrome = drawn - perPixel * size.height;
        height = (room - chrome) / perPixel;
    } else {
        // First step: shrink (or grow) in proportion; the next measurement refines it.
        height = size.height * (room / drawn);
    }

    height = Math.max(MIN_HEIGHT, Math.min(widest.height, Math.floor(height)));
    const width = Math.min(widest.width, Math.round(height / RATIO));
    const next = { width, height: Math.round(width * RATIO) };

    return next.width === size.width && next.height === size.height ? null : next;
}
