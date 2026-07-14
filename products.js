// Product data powering the hero slider.
// Images are real product/lifestyle photography (Unsplash License — free to use,
// no attribution required). Swap `image`/`imageHover` for your own catalogue
// photography by keeping the same 4:5 aspect ratio for consistent framing.
const unsplash = (id, params = "w=1000&h=1250&fit=crop&auto=format&q=80") =>
  `https://images.unsplash.com/${id}?${params}`;

export const products = [
  {
    id: "billfold-wallet",
    index: "01",
    name: "The Heritage Billfold",
    category: "Wallets",
    price: "$168",
    description: "Full-grain calfskin, hand-burnished edges, six card slots.",
    image: unsplash("photo-1757074757417-277a22105bc0"),
    imageHover: unsplash(
      "photo-1757074757417-277a22105bc0",
      "w=1000&h=1250&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.35&auto=format&q=80"
    ),
  },
  {
    id: "weekender-tote",
    index: "02",
    name: "The Provision Tote",
    category: "Bags",
    price: "$412",
    description: "Structured vegetable-tanned leather with a brass-hardware clasp.",
    image: unsplash("photo-1624687943971-e86af76d57de"),
    imageHover: unsplash(
      "photo-1624687943971-e86af76d57de",
      "w=1000&h=1250&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.3&auto=format&q=80"
    ),
  },
  {
    id: "signature-belt",
    index: "03",
    name: "The Signature Belt",
    category: "Belts",
    price: "$96",
    description: "1.25\" strap, solid-brass buckle, stitched by hand in-house.",
    image: unsplash("photo-1711443982852-b3df5c563448"),
    imageHover: unsplash(
      "photo-1711443982852-b3df5c563448",
      "w=1000&h=1250&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.4&auto=format&q=80"
    ),
  },
  {
    id: "keepsake-box",
    index: "04",
    name: "The Keepsake Gift Box",
    category: "Gift Sets",
    price: "$210",
    description: "A curated set, wrapped in linen and sealed with wax.",
    image: unsplash("photo-1760804876134-a8089aaeccca"),
    imageHover: unsplash(
      "photo-1760804876134-a8089aaeccca",
      "w=1000&h=1250&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.4&auto=format&q=80"
    ),
  },
];

export default products;
