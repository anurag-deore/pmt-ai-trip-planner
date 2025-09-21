import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { persist } from 'zustand/middleware';

export interface BudgetCategory {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  color: string;
}

export interface Expense {
  id: string;
  name: string;
  amount: number;
  category: string;
  date: string;
  description?: string;
}

interface BudgetState {
  totalBudget: number;
  categories: BudgetCategory[];
  expenses: Expense[];
  
  // Actions
  setTotalBudget: (amount: number) => void;
  updateCategoryBudget: (categoryId: string, amount: number) => void;
  addExpense: (expense: Expense) => void;
  updateExpense: (expenseId: string, updates: Partial<Expense>) => void;
  removeExpense: (expenseId: string) => void;
  
  // Computed getters
  getTotalSpent: () => number;
  getTotalAllocated: () => number;
  getRemainingBudget: () => number;
  getCategorySpent: (categoryId: string) => number;
}

const defaultCategories: BudgetCategory[] = [
  { id: 'accommodation', name: 'Accommodation', allocated: 100000, spent: 70000, color: 'bg-blue-500' },
  { id: 'food', name: 'Food & Dining', allocated: 65000, spent: 26000, color: 'bg-green-500' },
  { id: 'transport', name: 'Transportation', allocated: 50000, spent: 37500, color: 'bg-purple-500' },
  { id: 'activities', name: 'Activities', allocated: 40000, spent: 15000, color: 'bg-indigo-600' },
  { id: 'shopping', name: 'Shopping', allocated: 30000, spent: 0, color: 'bg-pink-500' },
  { id: 'other', name: 'Other', allocated: 15000, spent: 6000, color: 'bg-gray-500' },
];

export const useBudgetStore = create<BudgetState>()(
  persist(
    immer((set, get) => ({
      totalBudget: 300000,
      categories: defaultCategories,
      expenses: [
        {
          id: '1',
          name: 'Tokyo Hotel - 4 nights',
          amount: 40000,
          category: 'accommodation',
          date: '2024-10-01',
          description: 'Shibuya district hotel booking'
        },
        {
          id: '2',
          name: 'Kyoto Ryokan - 2 nights',
          amount: 30000,
          category: 'accommodation',
          date: '2024-10-05',
          description: 'Traditional Japanese inn experience'
        },
        {
          id: '3',
          name: 'Flight to Tokyo',
          amount: 29000,
          category: 'transport',
          date: '2024-09-30',
          description: 'Round trip flight booking'
        },
        {
          id: '4',
          name: 'JR Pass - 7 days',
          amount: 8500,
          category: 'transport',
          date: '2024-10-01',
          description: 'Japan Rail Pass for unlimited train travel'
        },
        {
          id: '5',
          name: 'Sushi dinner in Ginza',
          amount: 7000,
          category: 'food',
          date: '2024-10-02',
          description: 'High-end sushi restaurant experience'
        },
        {
          id: '6',
          name: 'Ramen and street food',
          amount: 3500,
          category: 'food',
          date: '2024-10-03',
          description: 'Local food exploration'
        },
        {
          id: '7',
          name: 'Tokyo Skytree tickets',
          amount: 2000,
          category: 'activities',
          date: '2024-10-02',
          description: 'Observation deck tickets'
        },
        {
          id: '8',
          name: 'Fushimi Inari shrine visit',
          amount: 1200,
          category: 'activities',
          date: '2024-10-06',
          description: 'Temple visit and hiking'
        },
        {
          id: '9',
          name: 'Pocket WiFi rental',
          amount: 3000,
          category: 'other',
          date: '2024-10-01',
          description: '7-day internet access device'
        },
        {
          id: '10',
          name: 'Travel insurance',
          amount: 3000,
          category: 'other',
          date: '2024-09-25',
          description: 'Comprehensive travel coverage'
        }
      ],

      setTotalBudget: (amount) =>
        set((state) => {
          state.totalBudget = amount;
        }),

      updateCategoryBudget: (categoryId, amount) =>
        set((state) => {
          const category = state.categories.find(c => c.id === categoryId);
          if (category) {
            category.allocated = amount;
          }
        }),

      addExpense: (expense) =>
        set((state) => {
          state.expenses.push(expense);
          // Update category spent amount
          const category = state.categories.find(c => c.id === expense.category);
          if (category) {
            category.spent += expense.amount;
          }
        }),

      updateExpense: (expenseId, updates) =>
        set((state) => {
          const expense = state.expenses.find(e => e.id === expenseId);
          if (expense) {
            // If category or amount changed, update the category spent amounts
            if (updates.category && updates.category !== expense.category) {
              // Remove from old category
              const oldCategory = state.categories.find(c => c.id === expense.category);
              if (oldCategory) {
                oldCategory.spent -= expense.amount;
              }
              // Add to new category
              const newCategory = state.categories.find(c => c.id === updates.category);
              if (newCategory) {
                newCategory.spent += updates.amount || expense.amount;
              }
            } else if (updates.amount && updates.amount !== expense.amount) {
              // Update amount in same category
              const category = state.categories.find(c => c.id === expense.category);
              if (category) {
                category.spent = category.spent - expense.amount + updates.amount;
              }
            }
            
            Object.assign(expense, updates);
          }
        }),

      removeExpense: (expenseId) =>
        set((state) => {
          const expenseIndex = state.expenses.findIndex(e => e.id === expenseId);
          if (expenseIndex > -1) {
            const expense = state.expenses[expenseIndex];
            // Update category spent amount
            const category = state.categories.find(c => c.id === expense.category);
            if (category) {
              category.spent -= expense.amount;
            }
            state.expenses.splice(expenseIndex, 1);
          }
        }),

      getTotalSpent: () => {
        const state = get();
        return state.expenses.reduce((sum, expense) => sum + expense.amount, 0);
      },

      getTotalAllocated: () => {
        const state = get();
        return state.categories.reduce((sum, category) => sum + category.allocated, 0);
      },

      getRemainingBudget: () => {
        const state = get();
        return state.totalBudget - state.getTotalSpent();
      },

      getCategorySpent: (categoryId) => {
        const state = get();
        return state.expenses
          .filter(expense => expense.category === categoryId)
          .reduce((sum, expense) => sum + expense.amount, 0);
      },
    })),
    {
      name: 'budget-store',
    }
  )
);
