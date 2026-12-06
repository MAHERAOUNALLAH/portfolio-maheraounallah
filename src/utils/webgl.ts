/** true if the browser can create a WebGL context (false on some old phones / locked-down PCs). */
export const hasWebGL = (): boolean => {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
};
