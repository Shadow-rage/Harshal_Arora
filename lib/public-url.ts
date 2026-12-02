/** Prefix public files for deployments hosted below the origin root. */
export function publicUrl(path: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return path.startsWith("/") && !path.startsWith("//") ? basePath + path : path;
}
