"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function sumByStatus(invoices) {
    return invoices.reduce((sum, invoice) => ({
        paid: sum.paid + (invoice.status === "paid" ? invoice.amount : 0),
        free: sum.free + (invoice.status === "free" ? invoice.amount : 0),
    }), { paid: 0, free: 0 });
}
const invoices = [
    { id: "1", amount: 100, status: "paid" },
    { id: "2", amount: 50, status: "free" },
    { id: "3", amount: 200, status: "paid" },
];
const result = sumByStatus(invoices);
console.log(result);
//# sourceMappingURL=task6.js.map