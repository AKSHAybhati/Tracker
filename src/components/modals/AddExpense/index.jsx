import React from "react";
import { useState } from "react";
import "./index.css";
import PopupModal from "../../../common/modal/popupModal";

const AddExpense = ({ onClose, visible, expenseList, setExpenseList }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  const handleAddExpense = () => {
    if (title.trim() && category && amount) {
      const newExpense = {
        id: Date.now(),
        title,
        amount: Number(amount),
        category,
      };
      
      const updatedExpenses = [...expenseList, newExpense];
      localStorage.setItem("expenseList", JSON.stringify(expenseList));
      setExpenseList(updatedExpenses);

      onClose();
      setTitle("");
      setCategory("");
      setAmount("");
    }
  };

  return (
    <PopupModal onClose={onClose} visible={visible}>
      <div className="AddExpense_card">
        <div className="topbar">
          <h2>Add New Expense</h2>
          <i class="bi bi-x" onClick={onClose}></i>
        </div>
        <div className="title_section">
          <div className="title">Title</div>
          <input
            type="text"
            className="title_input"
            placeholder="e.g., Grocery Shopping"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="category_section">
          <div className="category">Category</div>
          <select
            className="category_select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option value="Food and Dining">Food and Dining</option>
            <option value="Shopping">Shopping</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Transportation">Transportation</option>
            <option value="Utilities">Utilities</option>
            <option value="Health">Health</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="amount_section">
          <div className="amount">Amount</div>
          <input
            type="number"
            className="amount_input"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
            step="0.01"
          />
        </div>
        <div
          className="expense_button"
          onClick={handleAddExpense}
          style={{
            opacity: title.trim() && category && amount ? 1 : 0.5,
            cursor:
              title.trim() && category && amount ? "pointer" : "not-allowed",
          }}
        >
          Add expense
        </div>
      </div>
    </PopupModal>
  );
};

export default AddExpense;
