/* In the one-file build each picture sits in a hidden image tag marked data-asset. A site builder can move
   those to its own servers, so the address is read from the tag instead of being fixed here. */
export const asset = (path) =>
  (typeof document !== 'undefined' &&
    document.querySelector(`img[data-asset="${path.split('/').pop()}"]`)?.getAttribute('src')) ||
  path;
