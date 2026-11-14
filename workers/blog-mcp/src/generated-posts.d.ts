// The index is generated (and gitignored), so type-checking must not depend on it existing.
// Production bundling still fails loudly when the file is missing; see README.
declare module "*/generated/posts.json" {
  const index: unknown;
  export default index;
}
