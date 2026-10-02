export const convertHttpsToHttp = (url: string | null | undefined): string | undefined => {
  if (!url) return undefined;
  if (typeof url !== "string") return undefined;
  return url.replace(/^https:\/\//, "http://");
};
