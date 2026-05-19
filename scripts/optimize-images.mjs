import sharp from "sharp";

await sharp("src/assets/hero-desktop.png")
  .webp({ quality: 80 })
  .toFile("src/assets/hero-desktop.webp");

await sharp("src/assets/hero-mobile.png")
  .webp({ quality: 80 })
  .toFile("src/assets/hero-mobile.webp");

console.log("Images optimisées");
