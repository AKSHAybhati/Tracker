import React, { useState, useEffect } from "react";
import AddExpense from "../modals/AddExpense";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import "./index.css"

const Tracker = () => {
  const [expenseList, setExpenseList] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const saved = localStorage.getItem("expenseList");
    if (saved) {
      setExpenseList(JSON.parse(saved));
    }
  }, []);

  // Filter expenses based on selected category
  const filteredExpenses =
    selectedCategory === "All"
      ? expenseList
      : expenseList.filter((expense) => expense.category === selectedCategory);

  // Calculate total spent (based on filtered expenses)
  const totalSpent = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );

  // Calculate transaction count (based on filtered expenses)
  const transactionCount = filteredExpenses.length;

  const currentMonthAndYear = () => {
    const date = new Date();
    const options = { month: "long", year: "numeric" };
    return date.toLocaleDateString(undefined, options);
  };

  const handleExpense = () => {
    setModalOpen(true);
  };

  const handleDeleteExpense = (id) => {
    setExpenseList((prev) => {
      const updatedExpenses = prev.filter((expense) => expense.id !== id);
      localStorage.setItem("expenseList", JSON.stringify(updatedExpenses));
      return updatedExpenses;
    });
  };

  const categoryColors = {
    "Food and Dining": "rgb(253, 30, 30)",
    Shopping: "rgb(10, 100, 160)",
    Entertainment: "rgb(237, 249, 7)",
    Transportation: "rgb(54, 214, 21)",
    Utilities: "rgb(204, 16, 228)",
    Health: "rgb(248, 190, 81)",
    Other: "rgb(128, 128, 128)",
  };

  const categoryTotals = expenseList.reduce((prev, curr) => {
    const category = curr.category;
    prev[category] = (prev[category] || 0) + curr.amount; // 5000 + 5400
    return prev;
  }, {});

  // Filter category totals based on selected category (for values display)
  const filteredCategoryTotals =
    selectedCategory === "All"
      ? categoryTotals
      : { [selectedCategory]: categoryTotals[selectedCategory] || 0 };

  // Chart always shows all categories (not filtered)
  const chartLabels = Object.keys(categoryTotals);
  const chartValues = Object.values(categoryTotals);

  ChartJS.register(ArcElement, Tooltip, Legend);
  const data = {
    labels: chartLabels,
    datasets: [
      {
        label: "Total Expense",
        data: chartValues,
        backgroundColor: chartLabels.map(
          (category) => categoryColors[category] || "#61c1a6",
        ),
        hoverOffset: 20,
      },
    ],
  };

  return (
    <div className="mainComponent">
      <div className="navbarComponent">
        <div className="headerimage">
          <i class="bi bi-wallet"></i>
        </div>
        <div className="title">
          <div className="titlehead">Expense Track</div>
          <div className="description">Manage your finances with ease</div>
        </div>
      </div>
      <div className="secondaryComponent">
        <div className="cards">
          <div className="cardFirst">
            <div className="content">
              <div className="spent"> Total Spent</div>
              <div className="spentPrice">₹{totalSpent}</div>
            </div>
            <div className="icon">
              <i class="bi bi-graph-up-arrow"></i>
            </div>
          </div>
          <div className="cardSecond">
            <div className="content">
              <div className="spent"> Transactions</div>
              <div className="spentPrice">{transactionCount}</div>
            </div>
            <div className="dollarIcon">
              <i class="bi bi-currency-rupee"></i>
            </div>
          </div>
          <div className="cardThird">
            <div className="content">
              <div className="spent"> Period</div>
              <div className="spentPrice">{currentMonthAndYear()}</div>
            </div>
            <div className="calenderIcon">
              <i class="bi bi-calendar"></i>
            </div>
          </div>
        </div>
        <div className="expenseSection">
          <div className="addExpense_section">
            <div className="headingExpenses">
              <div className="expense_heading">Expenses</div>
              <div className="add_expenseButton" onClick={handleExpense}>
                {" "}
                + Add Expense
              </div>
            </div>
            <div className="types_expense">
              <div
                className={`type ${selectedCategory === "All" ? "active" : ""}`}
                onClick={() => setSelectedCategory("All")}
              >
                All
              </div>
              <div
                className={`type ${selectedCategory === "Food and Dining" ? "active" : ""}`}
                onClick={() => setSelectedCategory("Food and Dining")}
              >
                Food and Dining
              </div>
              <div
                className={`type ${selectedCategory === "Shopping" ? "active" : ""}`}
                onClick={() => setSelectedCategory("Shopping")}
              >
                Shopping
              </div>
              <div
                className={`type ${selectedCategory === "Entertainment" ? "active" : ""}`}
                onClick={() => setSelectedCategory("Entertainment")}
              >
                Entertainment
              </div>
              <div
                className={`type ${selectedCategory === "Transportation" ? "active" : ""}`}
                onClick={() => setSelectedCategory("Transportation")}
              >
                Transportation
              </div>
              <div
                className={`type ${selectedCategory === "Utilities" ? "active" : ""}`}
                onClick={() => setSelectedCategory("Utilities")}
              >
                Utilities
              </div>
              <div
                className={`type ${selectedCategory === "Health" ? "active" : ""}`}
                onClick={() => setSelectedCategory("Health")}
              >
                Health
              </div>
              <div
                className={`type ${selectedCategory === "Other" ? "active" : ""}`}
                onClick={() => setSelectedCategory("Other")}
              >
                Other
              </div>
            </div>
            <div className="expenseList">
              {filteredExpenses.length === 0 ? (
                <div className="no_expenses">No expenses added yet.</div>
              ) : (
                filteredExpenses.map((expense, index) => (
                  <div key={expense.id} className="expenseItem">
                    <div className="expense_leftSide">
                      <div className="expense">{expense.title}</div>
                      <div className="date_utility">
                        {expense.category}. {currentMonthAndYear()}
                      </div>
                    </div>
                    <div className="expenseRight_side">
                      <div className="price">₹{expense.amount}</div>
                      <div
                        className="deleteButton"
                        onClick={() => handleDeleteExpense(expense.id)}
                      >
                        <i class="bi bi-trash"></i>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="chart_expenses">
            <div className="chart_heading">Spending by Category</div>
            {expenseList.length === 0 ? (
              <div className="no_expense">No expenses to display.</div>
            ) : (
              <div className="chartContainer">
                <div className="chart" id="myChart">
                  <Doughnut data={data} />
                </div>
              </div>
            )}
            {Object.entries(filteredCategoryTotals).map(
              ([category, amount]) => (
                <div key={category} className="value_conatiner">
                  <div className="expenseType">
                    <div className="colorandCategory">
                      <div
                        className="color"
                        style={{
                          backgroundColor:
                            categoryColors[category] || "#61c1a6",
                        }}
                      ></div>
                      <div className="expense_category">{category}</div>
                    </div>
                    <div className="expense_amount">₹{amount}</div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
      <AddExpense
        visible={modalOpen}
        expenseList={expenseList}
        setExpenseList={setExpenseList}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};

export default Tracker;
