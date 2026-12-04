/**
 * Formats an array of products into a well-organized string list.
 *
 * @param {Array<Object>} products - The array of product objects.
 * @param {Object} [options] - Optional settings.
 * @param {string} [options.currency="BRL"] - Currency code for price formatting.
 * @param {string} [options.locale="pt-BR"] - Locale used to format the price.
 * @param {boolean} [options.numbered=true] - Whether to number each product.
 * @param {string} [options.separator="\n\n"] - Separator between products.
 * @returns {string} The formatted product list as a single string.
 */
export function formatProductList(products, options = {}) {
  const {
    currency = "BRL",
    locale = "pt-BR",
    numbered = true,
    separator = "\n\n",
  } = options;

  if (!Array.isArray(products) || products.length === 0) {
    return "No products available.";
  }

  return products
    .map((product, index) => {
      const price = Number(product.price).toLocaleString(locale, {
        style: "currency",
        currency,
      });

      const prefix = numbered ? `${index + 1}. ` : "";

      return [
        `${prefix}${product.name}`,
        `   Price: ${price}`,
        `   Description: ${product.description}`,
        `   Image: ${product.src}`,
      ].join("\n");
    })
    .join(separator);
}
