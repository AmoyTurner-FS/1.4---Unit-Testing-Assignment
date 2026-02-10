const obscureCreditCard = require("../src/obscureCreditCard");

describe("obscureCreditCard", () => {
  test("obscures a 12-char card (keeps last 4)", () => {
    expect(obscureCreditCard("123456789012")).toBe("********9012");
  });

  test("obscures a 16-char card (keeps last 4)", () => {
    expect(obscureCreditCard("1234567890123456")).toBe("************3456");
  });

  test("obscures a 13-char card", () => {
    expect(obscureCreditCard("1234567890123")).toBe("*********0123");
  });

  test("obscures a 15-char card", () => {
    expect(obscureCreditCard("123456789012345")).toBe("***********2345");
  });

  test("does not validate characters; still obscures if length is valid", () => {
    expect(obscureCreditCard("abcdEFGHijkl")).toBe("********ijkl");
  });

  test("returns Invalid Credit Card for length 11", () => {
    expect(obscureCreditCard("12345678901")).toBe("Invalid Credit Card");
  });

  test("returns Invalid Credit Card for length 17", () => {
    expect(obscureCreditCard("12345678901234567")).toBe("Invalid Credit Card");
  });

  test("returns Invalid Credit Card for empty string", () => {
    expect(obscureCreditCard("")).toBe("Invalid Credit Card");
  });

  test("returns Invalid Credit Card if input is not a string", () => {
    expect(obscureCreditCard(null)).toBe("Invalid Credit Card");
    expect(obscureCreditCard(123456789012)).toBe("Invalid Credit Card");
  });
});
