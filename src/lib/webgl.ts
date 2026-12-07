"use client";

import { useEffect, useState } from "react";

export interface WebGLGuardState {
  mounted: boolean;
  webglSupported: boolean;
  isMobile: boolean;
}

export function useWebGLGuard(): WebGLGuardState {
  const [state, setState] = useState<WebGLGuardState>({
    mounted: false,
    webglSupported: false,
    isMobile: false,
  });

  useEffect(() => {
    let supported = false;
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      supported = Boolean(gl);
    } catch {
      supported = false;
    }

    const checkViewport = () => {
      setState({
        mounted: true,
        webglSupported: supported,
        isMobile: window.innerWidth < 768,
      });
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  return state;
}
