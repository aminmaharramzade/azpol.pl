import { loadFont } from "@remotion/fonts";
import { getRemotionEnvironment, staticFile } from "remotion";

const faces: [string, string, string][] = [
  ["Inter", "Inter-Regular.otf", "400"],
  ["Inter", "Inter-Medium.otf", "500"],
  ["Inter", "Inter-SemiBold.otf", "600"],
  ["Inter", "Inter-Bold.otf", "700"],
  ["Inter", "Inter-ExtraBold.otf", "800"],
  ["Inter Display", "InterDisplay-Bold.otf", "700"],
  ["Inter Display", "InterDisplay-Black.otf", "900"],
];

let loaded = false;
/**
 * Inter (OFL) covers ə ğ ı İ ö ş ü ç. When rendering, the system-installed Inter is used
 * (install it on the render machine — see README); loading files over the local asset server
 * stalled under heavy render load. In the Studio the bundled files are loaded.
 */
export const loadFonts = () => {
  if (loaded) return;
  loaded = true;
  if (getRemotionEnvironment().isRendering) return;
  for (const [family, file, weight] of faces) {
    loadFont({ family, url: staticFile(`assets/fonts/${file}`), weight, format: "opentype" }).catch((e) => console.error(e));
  }
};
