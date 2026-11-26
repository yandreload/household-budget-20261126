// Penyimpanan dan hitung-hitungan DompetKeluarga. Semua data tinggal di
// localStorage (offline, tanpa server), diisi data contoh saat pertama kali
// dibuka. Modul ini satu-satunya yang menyentuh localStorage.

import { CATEGORIES, seedState } from './data.js';
import { monthOf } from './format.js';

const KEY = 'dompetkeluarga-v1';

let state = null;

export function loadState() {
  if (state) return state;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 1 && Array.isArray(parsed.transactions)) {
        state = parsed;
        return state;
      }
    }
  } catch {
    // localStorage rusak atau tidak tersedia: pakai data contoh di memori.
  }
  state = seedState();
  saveState();
  return state;
}

export function saveState() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Penyimpanan penuh atau diblokir: aplikasi tetap jalan di memori.
  }
}

export function resetState() {
  state = seedState();
  saveState();
  return state;
}

export function categoryColor(name) {
  return CATEGORIES.find((c) => c.name === name)?.color ?? '#64748b';
}

export function expenseCategories() {
  return CATEGORIES.filter((c) => c.type === 'out').map((c) => c.name);
}

export function incomeCategories() {
  return CATEGORIES.filter((c) => c.type === 'in').map((c) => c.name);
}

export function transactionsIn(month) {
  return loadState().transactions.filter((t) => monthOf(t.date) === month);
}

export function monthTotals(month) {
  let income = 0;
  let expense = 0;
  for (const t of transactionsIn(month)) {
    if (t.type === 'in') income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, left: income - expense };
}

export function totalsByCategory(month, type) {
  const map = new Map();
  for (const t of transactionsIn(month)) {
    if (t.type !== type) continue;
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
  }
  return [...map.entries()]
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}

export function runningBalance(month) {
  const rows = transactionsIn(month).slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  let balance = 0;
  return rows.map((t) => {
    balance += t.type === 'in' ? t.amount : -t.amount;
    return { ...t, balance };
  });
}

export function addTransaction(t) {
  const s = loadState();
  const id = `t${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
  s.transactions.push({ id, ...t });
  saveState();
  return id;
}

export function updateTransaction(id, patch) {
  const s = loadState();
  const row = s.transactions.find((t) => t.id === id);
  if (!row) return false;
  Object.assign(row, patch);
  saveState();
  return true;
}

export function deleteTransaction(id) {
  const s = loadState();
  const before = s.transactions.length;
  s.transactions = s.transactions.filter((t) => t.id !== id);
  saveState();
  return s.transactions.length < before;
}

export function setBudget(category, amount) {
  const s = loadState();
  s.budgets[category] = Math.max(0, Math.round(amount) || 0);
  saveState();
}

export function totalBudget() {
  return Object.values(loadState().budgets).reduce((a, b) => a + b, 0);
}

export function toggleBillPaid(billId, month) {
  const s = loadState();
  const bill = s.bills.find((b) => b.id === billId);
  if (!bill) return false;
  const i = bill.paid.indexOf(month);
  if (i === -1) bill.paid.push(month);
  else bill.paid.splice(i, 1);
  saveState();
  return true;
}

export function addBill(bill) {
  const s = loadState();
  const id = `tag${Date.now().toString(36)}`;
  s.bills.push({ id, paid: [], ...bill });
  saveState();
  return id;
}

export function addFunds(goalId, amount) {
  const s = loadState();
  const goal = s.goals.find((g) => g.id === goalId);
  if (!goal) return false;
  goal.saved = Math.min(goal.target, goal.saved + Math.max(0, Math.round(amount) || 0));
  saveState();
  return true;
}

export function addGoal(goal) {
  const s = loadState();
  const id = `goal${Date.now().toString(36)}`;
  s.goals.push({ id, saved: 0, ...goal });
  saveState();
  return id;
}
