'use client';

import { 
  Plus, 
  IndianRupee, 
  PieChart, 
  TrendingUp, 
  Bed, 
  Utensils, 
  Car, 
  Camera,
  ShoppingBag,
  MoreHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useBudgetStore } from '@/stores/budgetStore';

interface BudgetingSectionProps {
  className?: string;
}

export const BudgetingSection = ({ className = '' }: BudgetingSectionProps) => {
  const { 
    totalBudget, 
    categories, 
    expenses,
    getTotalSpent, 
    getRemainingBudget 
  } = useBudgetStore();
  
  const totalSpent = getTotalSpent();
  const remainingBudget = getRemainingBudget();

  const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    accommodation: Bed,
    food: Utensils,
    transport: Car,
    activities: Camera,
    shopping: ShoppingBag,
    other: MoreHorizontal,
  };

  return (
    <div className={`bg-white ${className}`}>
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Budgeting</h2>
          <Button variant="outline" size="sm" className="text-indigo-600 border-indigo-200">
            <TrendingUp className="w-4 h-4 mr-2" />
            Set budget
          </Button>
        </div>

        {/* Budget Overview */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <IndianRupee className="w-5 h-5 mr-2 text-green-600" />
              Budget Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-gray-900">₹{totalBudget.toLocaleString('en-IN')}</div>
                <div className="text-sm text-gray-600">Total Budget</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">₹{totalSpent.toLocaleString('en-IN')}</div>
                <div className="text-sm text-gray-600">Spent</div>
              </div>
              <div>
              <div className="text-2xl font-bold text-blue-600">
                ₹{remainingBudget.toLocaleString('en-IN')}
              </div>
                <div className="text-sm text-gray-600">Remaining</div>
              </div>
            </div>

            {totalBudget > 0 && (
              <div className="mt-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Budget Progress</span>
                  <span>{((totalSpent / totalBudget) * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((totalSpent / totalBudget) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Budget Categories */}
        <div className="space-y-4">
          <h3 className="font-medium text-gray-900">Budget by Category</h3>
          
          {categories.map((category) => {
            const Icon = categoryIcons[category.id] || MoreHorizontal;
            const percentage = category.allocated > 0 ? (category.spent / category.allocated) * 100 : 0;
            
            return (
              <Card key={category.id} className="hover:shadow-sm transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 ${category.color} rounded-lg flex items-center justify-center mr-3`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{category.name}</h4>
                        <p className="text-sm text-gray-600">
                          ₹{category.spent.toLocaleString('en-IN')} of ₹{category.allocated.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {percentage > 0 && (
                        <Badge 
                          variant={percentage > 100 ? "destructive" : "secondary"}
                          className="text-xs"
                        >
                          {percentage.toFixed(0)}%
                        </Badge>
                      )}
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  {category.allocated > 0 && (
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          percentage > 100 ? 'bg-red-500' : category.color
                        }`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      ></div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Separator className="my-6" />

        {/* Expenses */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900">Recent Expenses</h3>
            <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
              <Plus className="w-4 h-4 mr-2" />
              Add expense
            </Button>
          </div>
          
          {expenses.length > 0 ? (
            <div className="space-y-3">
              {expenses.slice(-5).reverse().map((expense) => {
                const category = categories.find(c => c.id === expense.category);
                const Icon = categoryIcons[expense.category] || MoreHorizontal;
                
                return (
                  <Card key={expense.id} className="hover:shadow-sm transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className={`w-8 h-8 ${category?.color || 'bg-gray-500'} rounded-lg flex items-center justify-center mr-3`}>
                            <Icon className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{expense.name}</h4>
                            <p className="text-sm text-gray-600">
                              {new Date(expense.date).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric' 
                              })} • {category?.name}
                            </p>
                            {expense.description && (
                              <p className="text-xs text-gray-500 mt-1">{expense.description}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="font-semibold text-gray-900">₹{expense.amount.toLocaleString('en-IN')}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
              
              {expenses.length > 5 && (
                <div className="text-center pt-2">
                  <Button variant="outline" size="sm" className="text-orange-600 border-orange-200">
                    View all {expenses.length} expenses
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <PieChart className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm">No expenses added yet</p>
              <p className="text-xs mt-1">Start tracking your trip expenses</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
