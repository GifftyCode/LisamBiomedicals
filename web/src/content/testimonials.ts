export type Testimonial = {
  id?: number;
  organisation: string;
  /** The person's name, exactly as they want it shown */
  name?: string;
  role: string;
  /** Empty shows the organisation's name instead */
  logo: string;
  /** Short line shown in bold. Their words, as sent or approved by them. */
  headline: string;
  quote: string;
  /** True once Lisam holds their written permission to publish */
  approved: boolean;
};
