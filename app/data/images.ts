/**
 * High-resolution stock scooty / EV imagery (Pexels & Unsplash).
 * Local LD files removed from use — drop your own HD photos in /public/images later.
 */
const pexels = (id: string, w = 2400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

const unsplash = (id: string, w = 2400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`

export const siteImages = {
  hero: pexels('16166804', 2600),
  heroAlt: unsplash('photo-1558981403-c5f9899a28bc', 2400),
  showroom: unsplash('photo-1558981806-ec527fa84c39', 2400),
  charging: unsplash('photo-1593941707882-a5bba14938c7', 2000),
  delivery: unsplash('photo-1449426468159-d96dbf08f19f', 2000),
  street: unsplash('photo-1558618666-fcd25c85cd64', 2200),
  night: pexels('16166804', 2200),
  detail: unsplash('photo-1609630875171-b1321377ee65', 2200),
}

const covers = [
  unsplash('photo-1558618666-fcd25c85cd64', 1600),
  unsplash('photo-1609630875171-b1321377ee65', 1600),
  unsplash('photo-1558981403-c5f9899a28bc', 1600),
  unsplash('photo-1558981806-ec527fa84c39', 1600),
  unsplash('photo-1449426468159-d96dbf08f19f', 1600),
  unsplash('photo-1502744688674-c619d1586c9e', 1600),
  pexels('16166804', 1600),
]

function set(i: number, extra: string[] = []) {
  return {
    cover: covers[i % covers.length],
    gallery: [covers[i % covers.length], ...extra, siteImages.hero, siteImages.street],
  }
}

export const bikeImages: Record<string, { cover: string; gallery: string[] }> = {
  m2: set(0, [covers[1]]),
  m3: set(1, [covers[2]]),
  f53: set(2, [covers[3]]),
  f71: set(3, [covers[4]]),
  f71s: set(4, [covers[5]]),
  f71l: set(5, [covers[6]]),
  f56l: set(6, [covers[0]]),
}

export const galleryShots = [
  { title: 'Night city scooty', caption: 'Urban electric commute', src: siteImages.hero },
  { title: 'Street presence', caption: 'Ready for daily rides', src: siteImages.street },
  { title: 'Performance lines', caption: 'Modern EV styling', src: siteImages.showroom },
  { title: 'Charge ready', caption: 'Home & shop charging', src: siteImages.charging },
  { title: 'Delivery day energy', caption: 'Ride home electric', src: siteImages.delivery },
  { title: 'After dark', caption: 'LED-lit confidence', src: siteImages.night },
]
