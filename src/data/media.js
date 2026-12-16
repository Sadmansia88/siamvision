// Helpers that turn a short asset name into a full media object.
// To use your own photos: drop files in /public/media/img (plus an optional "-sm" 800px copy)
// and add their pixel size below, or pass any URL string straight into a project.

const BASE = import.meta.env.BASE_URL

// width x height of the bundled sample images (used to reserve space and pick layouts)
const DIMS = {
  'concept-1': [1800, 1200], 'concept-2': [1200, 1600], 'concept-3': [1400, 1400],
  'desert-1': [2100, 900], 'desert-2': [1800, 1200],
  'event-1': [1800, 1200], 'event-2': [2100, 900], 'event-3': [1200, 1600], 'event-4': [1800, 1200],
  'fashion-1': [1200, 1800], 'fashion-2': [1200, 1600], 'fashion-3': [1200, 1600], 'fashion-4': [1800, 1200],
  'interior-1': [2100, 900], 'interior-2': [1800, 1200], 'interior-3': [1200, 1600],
  'landscape-1': [2100, 900], 'landscape-2': [1800, 1200], 'landscape-3': [1800, 1200], 'landscape-4': [1200, 1600], 'landscape-5': [2100, 900],
  'lifestyle-1': [1800, 1200], 'lifestyle-2': [1200, 1600], 'lifestyle-3': [1800, 1200],
  'model-1': [1200, 1800], 'model-2': [1200, 1600],
  'music-1': [2100, 900], 'music-2': [1800, 1200], 'music-3': [1200, 1600],
  'portrait-1': [1200, 1600], 'portrait-2': [1200, 1600], 'portrait-3': [1800, 1200], 'portrait-4': [1200, 1800], 'portrait-5': [1200, 1600],
  'product-1': [1200, 1600], 'product-2': [1400, 1400], 'product-3': [1800, 1200],
  'road-1': [2100, 900], 'road-2': [1800, 1200],
  'streaks-1': [2100, 900], 'streaks-2': [1800, 1200],
  'street-1': [1800, 1200], 'street-2': [1200, 1600], 'street-3': [2100, 900], 'street-4': [1800, 1200],
  'wedding-1': [1800, 1200], 'wedding-2': [1200, 1600], 'wedding-3': [1800, 1200], 'wedding-4': [1200, 1800],
}

/** img('portrait-1', 'caption') → { src, sm, w, h, caption } */
export function img(name, caption = '') {
  if (/^(https?:)?\/\//.test(name) || name.startsWith('/')) return { src: name, sm: name, w: 3, h: 2, caption }
  const [w, h] = DIMS[name] || [3, 2]
  return { src: `${BASE}media/img/${name}.jpg`, sm: `${BASE}media/img/${name}-sm.jpg`, w, h, caption }
}

/** video('short-film') → url of a bundled clip, or pass any mp4/YouTube/Vimeo URL */
export function video(name) {
  if (!name) return null
  if (/^(https?:)?\/\//.test(name)) return name
  return `${BASE}media/video/${name}.mp4`
}

/** normalise whatever a data file holds (string or object) into a media object */
export function toMedia(m) {
  if (!m) return null
  return typeof m === 'string' ? img(m) : m
}
