// Starting prices in rupees. Rent is per month.
export const properties = [
  { id: "buy-1-bhk", deal: "buy", type: "1 BHK", price: 4000000 },
  { id: "buy-2-bhk", deal: "buy", type: "2 BHK", price: 6000000 },
  { id: "buy-3-bhk", deal: "buy", type: "3 BHK", price: 9000000 },
  { id: "buy-office", deal: "buy", type: "Office", price: 10000000 },
  { id: "rent-1-bhk", deal: "rent", type: "1 BHK", price: 17000 },
  { id: "rent-2-bhk", deal: "rent", type: "2 BHK", price: 60000 },
  { id: "rent-3-bhk", deal: "rent", type: "3 BHK", price: 90000 },
  { id: "rent-office", deal: "rent", type: "Office", price: 15000 },
];

export const types = ["1 BHK", "2 BHK", "3 BHK", "Office"];

// Budgets offered in the filters. Buying and renting need different ones.
export const budgets = {
  buy: [5000000, 7500000, 10000000],
  rent: [20000, 60000, 100000],
};
