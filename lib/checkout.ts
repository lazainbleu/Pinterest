export function getPolarCheckoutUrl() {
  const checkoutUrl = process.env.NEXT_PUBLIC_POLAR_CHECKOUT_URL;

  if (!checkoutUrl) {
    throw new Error(
      "Missing required environment variable: NEXT_PUBLIC_POLAR_CHECKOUT_URL",
    );
  }

  return checkoutUrl;
}
