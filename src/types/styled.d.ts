import "styled-components";
import { theme, discographyTheme } from "../styles/theme";

type BaseTheme = typeof theme;
type DiscographyTheme = typeof discographyTheme;

declare module "styled-components" {
  export interface DefaultTheme extends BaseTheme {
    colors: BaseTheme["colors"] &
      Partial<Omit<DiscographyTheme["colors"], keyof BaseTheme["colors"]>> & {
        text: BaseTheme["colors"]["text"] &
          Partial<DiscographyTheme["colors"]["text"]>;
      };
    shadows: BaseTheme["shadows"] &
      Partial<Omit<DiscographyTheme["shadows"], keyof BaseTheme["shadows"]>>;
  }
}
