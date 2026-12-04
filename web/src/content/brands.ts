export type Brand = {
  id?: number;
  name: string;
  /** Empty shows the name as a wordmark */
  logo: string;
  /** Display width in pixels, so the logos look balanced beside each other */
  width: number;
  url?: string;
  /** True once Lisam confirms they supply this brand */
  confirmed: boolean;
};
