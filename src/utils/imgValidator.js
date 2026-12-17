const IMAGE_EXT = /\.(png|jpe?g|gif|webp|avif|svg|bmp|ico)(\?.*)?$/i;
const DOMAIN_RE = /^([a-z0-9-]+\.)+[a-z]{2,}$/i;

export const isValidImageUrl = (value, { requireImageExt = false } = {}) => {
  if (!value) return true; // поле необязательное
  if (typeof value !== "string") return false;
  if (value.length > 2048) return false;
  if (/\s/.test(value)) return false;

  let url;
  try {
    url = new URL(value);
  } catch {
    return false;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return false;
  if (!url.hostname) return false;
  if (!DOMAIN_RE.test(url.hostname)) return false;
  if (requireImageExt && !IMAGE_EXT.test(url.pathname)) return false;

  return true;
};

export const getImageUrlError = (value, opts) => {
  if (!value) return "";
  return isValidImageUrl(value, opts)
    ? ""
    : "Введите корректную ссылку на изображение (http:// или https://)";
};
