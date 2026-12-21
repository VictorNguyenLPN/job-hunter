"use client";

import { useEffect } from "react";
import {
  applyAppearance,
  loadAppearance,
} from "../../../assets/brand/appearance";

export function RestoreAppearance() {
  useEffect(() => {
    applyAppearance(document.documentElement, loadAppearance());
  }, []);

  return null;
}
