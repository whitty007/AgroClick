import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const source = await readFile(new URL("../js/data.js", import.meta.url), "utf8");
const storage = new Map();
const context = {
  document: { addEventListener() {} },
  localStorage: {
    getItem: key => storage.get(key) || null,
    setItem: (key, value) => storage.set(key, String(value)),
    removeItem: key => storage.delete(key),
  },
};
storage.set("agroclick_shops", JSON.stringify([{
  id: "shop-1",
  items: [
    { id: "item-1", quantity: 5, outOfStock: false },
    { id: "item-2", quantity: 0, outOfStock: true },
    { id: "item-3", outOfStock: false },
  ],
}]));
const vmContext = vm.createContext(context);
vm.runInContext(source, vmContext);
const DB = vm.runInContext("DB", vmContext);

test("checkout bill applies fixed convenience fee tiers and Rs 5 delivery fee", () => {
  const cases = [
    [0, 0],
    [1, 7],
    [199.99, 7],
    [200, 15],
    [499.99, 15],
    [500, 30],
    [1000, 30],
    [1000.01, 40],
  ];

  for (const [productTotal, expectedFee] of cases) {
    const bill = context.calculateOrderBill(productTotal);
    assert.equal(bill.productTotal, productTotal);
    assert.equal(bill.convenienceFee, expectedFee);
    assert.equal(bill.deliveryPartnerFee, 5);
    assert.equal(bill.total, productTotal + expectedFee + 5);
  }
});

test("cart updates reject quantities above stock and unavailable products", () => {
  assert.equal(DB.setCartQty("shop-1", "item-1", 5), true);
  assert.equal(DB.setCartQty("shop-1", "item-1", 6), false);
  assert.equal(DB.setCartQty("shop-1", "item-2", 1), false);
  assert.equal(DB.getShop("shop-1").items.find(item => item.id === "item-3").quantity, 10);
  assert.equal(
    JSON.parse(storage.get("agroclick_shops"))[0].items.find(item => item.id === "item-3").quantity,
    10,
  );
  assert.equal(DB.setCartQty("shop-1", "item-3", 10), true);
  assert.equal(DB.setCartQty("shop-1", "item-3", 11), false);
  assert.equal(DB.setCartQty("missing-shop", "item-1", 1), false);
  assert.equal(DB.getCart()["shop-1"]["item-1"], 5);
});

test("incrementing a cart item cannot add more than its remaining stock", () => {
  assert.equal(DB.setCartQty("shop-1", "item-1", 4), true);
  assert.equal(DB.addToCart("shop-1", "item-1"), true);
  assert.equal(DB.addToCart("shop-1", "item-1"), false);
  assert.equal(DB.getCart()["shop-1"]["item-1"], 5);
});
