import { img } from './media'

// Add, remove or reorder categories here; projects point at them by `slug`.
export const photoCategories = [
  { slug: 'portrait', title: 'Portrait', cover: img('portrait-1'), description: 'Faces in shaped light — musicians, makers and people who rarely sit for a camera.' },
  { slug: 'street', title: 'Street', cover: img('street-1'), description: 'Night walks through wet cities, chasing neon, strangers and the half-second before they turn.' },
  { slug: 'wedding', title: 'Wedding', cover: img('wedding-1'), description: 'Unhurried, honest coverage of the day as it was — the nerves, the tears, the last dance.' },
  { slug: 'event', title: 'Event', cover: img('event-1'), description: 'Concerts, launches and festivals, shot from the pit and the back row alike.' },
  { slug: 'fashion-editorial', title: 'Fashion & Editorial', cover: img('fashion-1'), description: 'Hard light, long shadows and clothes that move — editorials for independent labels and magazines.' },
  { slug: 'travel-landscape', title: 'Travel & Landscape', cover: img('landscape-1'), description: 'Ridgelines at last light and coastlines in fog, from the Atlantic edge to the tea hills of Sylhet.' },
  { slug: 'conceptual', title: 'Conceptual', cover: img('concept-1'), description: 'Staged images about scale, solitude and time, built in-camera with minimal retouching.' },
  { slug: 'lifestyle', title: 'Lifestyle', cover: img('lifestyle-1'), description: 'Quiet domestic scenes for brands that want warmth without the stock-photo shine.' },
  { slug: 'product', title: 'Product', cover: img('product-1'), description: 'Objects lit like portraits — bottles, ceramics and small-batch goods with a story.' },
]

export const filmCategories = [
  { slug: 'music-video', title: 'Music Videos', cover: img('music-1'), description: 'Haze, colour and movement cut to rhythm for independent artists and labels.' },
  { slug: 'short-film', title: 'Short Films', cover: img('road-1'), description: 'Compact stories with room to breathe, shot for festivals and online premieres.' },
  { slug: 'narrative', title: 'Narrative Films', cover: img('interior-1'), description: 'Long-form drama where light carries the emotional weight of each scene.' },
  { slug: 'model', title: 'Model Cinematography', cover: img('model-1'), description: 'Motion portfolios and casting films that show how a person moves, not only how they look.' },
  { slug: 'fashion-film', title: 'Fashion Films', cover: img('fashion-4'), description: 'Seasonal films for labels that want texture, mood and garments in motion.' },
  { slug: 'commercial', title: 'Brand Commercials', cover: img('product-3'), description: 'Cinematic spots for brands with something real to say about how they make things.' },
  { slug: 'documentary', title: 'Documentary', cover: img('desert-1'), description: 'Observational films made with small crews and a lot of time on location.' },
  { slug: 'event-film', title: 'Event Films', cover: img('event-2'), description: 'Recap films and wedding features that play like short cinema, not highlight reels.' },
  { slug: 'experimental', title: 'Experimental & Visual', cover: img('streaks-1'), description: 'In-camera light painting, long exposures and visual pieces for screens and stages.' },
]
