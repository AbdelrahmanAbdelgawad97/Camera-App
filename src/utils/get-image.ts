const images = import.meta.glob(
  "/src/assets/*.png",
  {
    eager: true,
    import: "default",
  }
) as Record<string, string>;

export function getImage(imageName: string) {
  return images[`/src/assets/${imageName}`];
}