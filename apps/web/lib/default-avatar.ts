export const defaultAvatarGridSize = 10;

const palette = ["var(--brand-ink)", "var(--brand-rust)", "var(--brand-paper)"];

export function generateDefaultAvatar(accountId: string) {
  // Seed the pixel colors so the server and browser render the same avatar.
  let state = 0;
  for (let index = 0; index < accountId.length; index++) {
    state = (Math.imul(state, 31) + accountId.charCodeAt(index)) >>> 0;
  }

  return Array.from({ length: defaultAvatarGridSize ** 2 }, () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const colorIndex = Math.floor((state / 2 ** 32) * palette.length);
    return palette[colorIndex];
  });
}
