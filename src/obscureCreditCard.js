function obscureCreditCard(cardNumber) {
  if (typeof cardNumber !== "string") return "Invalid Credit Card";

  const len = cardNumber.length;

  if (len < 12 || len > 16) return "Invalid Credit Card";

  const last4 = cardNumber.slice(-4);
  const masked = "*".repeat(len - 4);

  return masked + last4;
}

module.exports = obscureCreditCard;
