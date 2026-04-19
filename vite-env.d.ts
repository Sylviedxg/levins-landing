/// <reference types="vite/client" />

declare module "@/components/TrueFocus" {
  import type { FC } from "react";

  export type TrueFocusProps = {
    sentence?: string;
    separator?: string;
    manualMode?: boolean;
    blurAmount?: number;
    borderColor?: string;
    glowColor?: string;
    animationDuration?: number;
    pauseBetweenAnimations?: number;
    className?: string;
  };

  const TrueFocus: FC<TrueFocusProps>;
  export default TrueFocus;
}
