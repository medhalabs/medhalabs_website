/* The click-to-check demo and test results, from Encore_analytics/output/website-proof. */

export type Order = { id: string; day: string; status: string; total: number };

const DONE = "Production Completed";
const OFF = "Order Cancelled";

/** Invented orders, so no client data is shown. */
export const ORDERS: Order[] = [
  { id: "EX101", day: "2 Nov", status: DONE, total: 1240 },
  { id: "EX102", day: "2 Nov", status: DONE, total: 386.5 },
  { id: "EX103", day: "3 Nov", status: "QC In Progress", total: 2115 },
  { id: "EX104", day: "3 Nov", status: OFF, total: 540 },
  { id: "EX105", day: "4 Nov", status: DONE, total: 918.75 },
  { id: "EX106", day: "5 Nov", status: "Production In Progress", total: 1672 },
  { id: "EX107", day: "5 Nov", status: DONE, total: 264.25 },
  { id: "EX108", day: "6 Nov", status: "Order Created", total: 803.5 },
];

const dollars = (n: number, min: number, max: number) =>
  `A$${n.toLocaleString("en-AU", { minimumFractionDigits: min, maximumFractionDigits: max })}`;
const money = (n: number) => dollars(n, 0, n < 1000 ? 2 : 0);
export const cents = (n: number) => dollars(n, 2, 2);

const add = (rows: Order[]) => rows.reduce((sum, o) => sum + o.total, 0);
const live = (o: Order) => o.status !== OFF;
const done = (o: Order) => o.status === DONE;

export type Figure = {
  name: string;
  formula: string;
  uses: (o: Order) => boolean;
  result: (rows: Order[]) => string;
  /** The two numbers divided to get the result, when it is a ratio. */
  parts?: (rows: Order[]) => [string, string][];
  /** Which records count towards the top of the ratio. */
  counts?: (o: Order) => boolean;
};

// Names and formulas follow the product.
export const FIGURES: Figure[] = [
  {
    name: "Revenue",
    formula: "Add up the total (including GST) of every order created in the period, leaving out cancelled orders.",
    uses: live,
    result: (rows) => money(add(rows)),
  },
  {
    name: "Average order value",
    formula: "Revenue divided by the number of orders (cancelled orders left out).",
    uses: live,
    result: (rows) => money(add(rows) / rows.length),
    parts: (rows) => [["Revenue", money(add(rows))], ["Orders", String(rows.length)]],
  },
  {
    name: "Production completion",
    formula: "Completed orders divided by all non-cancelled orders created in the period. A tick marks the completed ones.",
    uses: live,
    result: (rows) => `${((100 * rows.filter(done).length) / rows.length).toFixed(2)}%`,
    parts: (rows) => [["Completed", String(rows.filter(done).length)], ["All orders", String(rows.length)]],
    counts: done,
  },
  {
    name: "Cancelled orders",
    formula: "Count the orders created in the period whose status is Order Cancelled.",
    uses: (o) => !live(o),
    result: (rows) => String(rows.length),
  },
];

export const TESTED: { area: string; figures: string[] }[] = [
  {
    area: "Orders",
    figures: ["Revenue", "Orders", "Average order value", "Cancelled orders", "Orders on hold", "Far-suburb orders", "Orders in progress", "Completed orders", "Late orders", "Delivered, status not updated", "Priority orders open", "Production completion", "Remake rate", "Discount value", "Average lead time"],
  },
  {
    area: "Customers",
    figures: ["Active customers", "Active customers, by month", "New customers", "Customers on credit hold", "Average orders per customer", "Top customer share", "Repeat-order rate", "Customers with no order in 30 days", "Customers with no order in 60 days", "Customers with no order in 90 days", "Budget attainment", "Share of full-year budget"],
  },
  {
    area: "Order lines",
    figures: ["Order lines", "Line value (ex GST)", "Average line value", "Remake lines", "Custom lines", "Designed lines", "Lines per order", "Lines in production", "Distinct item codes", "Top material", "Quantity"],
  },
  {
    area: "Production",
    figures: ["Jobs pushed", "Jobs in queue", "Jobs in progress", "QC pending", "Priority jobs open", "Jobs completed on the latest day", "Average cycle time", "Push-to-production lag", "Average production cycle", "Push-to-production lag, finished jobs", "Operators active (7 days)", "Remakes", "Inter-branch orders"],
  },
  {
    area: "Deliveries",
    figures: ["Orders to deliver", "Orders delivered", "Out for delivery", "Failed deliveries", "Far-suburb deliveries", "Deliveries due on the latest day", "Deliveries due the next day", "On-time delivery", "Average delivery attempts", "Proof of delivery captured", "Delivery runs", "Drivers on duty", "Orders per run"],
  },
  {
    area: "Quotes",
    figures: ["Quotes created", "Quote value", "Average quote value", "Quotes converted", "Quote value converted", "Conversion by number", "Conversion by value", "Quote conversion, by month", "Average days to convert", "Open quotes: created", "Open quotes: in progress", "Open quotes: ready", "Possibly lost quotes"],
  },
];
