interface Stock {
	product: string;
	type: 'in' | 'out';
	qty: number;
}

type TotalStocks = Record<string, number>;

const data: Stock[] = [
  { product: 'A', type: 'in', qty: 10 },
  { product: 'A', type: 'out', qty: 4 },
  { product: 'B', type: 'in', qty: 20 },
  { product: 'B', type: 'out', qty: 10 },
  { product: 'C', type: 'in', qty: 100 },
  { product: 'C', type: 'out', qty: 50 },
  { product: 'D', type: 'in', qty: 10 },
  { product: 'D', type: 'out', qty: 5 },
  { product: 'E', type: 'in', qty: 10 },
];

// expected output: { A: 6, B: 10, C: 50, D: 5, E: 10 }
function calculateStocks(stocks: Stock[]): TotalStocks {
	const products = stocks.map(a => a.product)
		.filter((value, index, self) => self.indexOf(value) === index);

	const currentStocks: TotalStocks = {};
	for (const product of products) {
		const calc = stocks.filter(s => s.product == product)
			.reduce((acc, cv) => (cv.type == 'out' ? acc - cv.qty : acc + cv.qty), 0)
		currentStocks[product] = calc;
	}

	return currentStocks;
}

console.log(calculateStocks(data))
