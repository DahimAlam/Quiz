import React from "react";
import Modal from "./Modal.jsx";
import ExpenseForm from "./ExpenseForm.jsx";
import { uid } from "../utils/format.js";

export default function ExpenseModal({ editing, onSave, onClose }) {
  const handleSave = (values) => {
    onSave({ ...values, id: values.id || uid() });
  };

  return (
    <Modal title={editing ? "Edit expense" : "Add expense"} onClose={onClose}>
      <ExpenseForm initial={editing} onSave={handleSave} onCancel={onClose} />
    </Modal>
  );
}
