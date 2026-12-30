/** An Edge Classic gradient image as a CSS background, from public/gradients. */
export const gradient = (name: string, position = "center") =>
  `url("${import.meta.env.BASE_URL}gradients/${name}.webp") ${position} / cover no-repeat #17100F`;

/** The full-size JPG, for slides. */
export const slideImage = (name: string) =>
  `${import.meta.env.BASE_URL}gradients/${name}.jpg`;
