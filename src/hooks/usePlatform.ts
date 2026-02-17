import React from "react";
import { PlatformContext } from "../presentation/components/provider";

// export const usePlatform = () => {
//   const context = React.useContext(PlatformContext);
//   if (!context) {
//     throw new Error("usePlatform must be used within a PlatformProvider");
//   }
//   return context.platform;
// };

export const useWindows = () => {
  const context = React.useContext(PlatformContext);
  if (!context) {
    throw new Error("useWindows must be used within a PlatformProvider");
  }
  return context.windows;
};
