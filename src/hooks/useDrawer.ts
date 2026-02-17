import React from "react";
import { DrawerContext } from "../presentation/components/provider";

export const useDrawerManager = () => {
  const context = React.useContext(DrawerContext);
  if (!context) {
    throw new Error("useDrawerManager must be used within a DrawerContext");
  }
  const { confirmationAction, ...rest } = context;
  return rest;
};

export const useConfirmationAction = () => {
  const context = React.useContext(DrawerContext);
  if (!context) {
    throw new Error("useDrawerManager must be used within a DrawerContext");
  }
  return context.confirmationAction;
};
