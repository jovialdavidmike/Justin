

export interface Service {
  // FIX: The icon is used as an emoji string, not a JSX element. Changing the type to `string` resolves the "Cannot find namespace 'JSX'" error and correctly types the data.
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
}