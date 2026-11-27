export type { Translations } from './types';
export { en as t } from './en';

export function avatarSrc(style: string, seed: string) {
  return `https://api.dicebear.com/9.x/${style}/png?seed=${seed}&size=28&backgroundColor=0a0909,7f1d1d,141111,9f1239,1c1717`;
}
