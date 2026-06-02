import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

const Todo = ({ todo, toggleTodo, deleteTodo, modifyTodo }) => {
  const [show, setShow] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleDelete = () => {
    deleteTodo(todo.id);
    handleClose();
  };

  const handleToggleComplete = () => {
    toggleTodo(todo.id);
  };

  const handleSave = () => {
    modifyTodo(todo.id, editedText);
    setIsEditing(false);
  }

  return (
    <div className="d-flex align-items-center gap-2 p-3 border rounded mb-2" style={{ backgroundColor: todo.completed ? '#d4edda' : '#f8d7da' }}>
      {isEditing ? (
        <>
          <Form.Check
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggleComplete}
          />
          <input type="text" value={editedText} onChange={(e) => setEditedText(e.target.value)} className="flex-grow-1" />
          <Button variant="success" onClick={handleSave}>
            Save
          </Button>
          <Button variant="secondary" onClick={() => setIsEditing(false)}>
            Cancel
          </Button>
        </>
      ) : (
        <>
          <Form.Check
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggleComplete}
          />
          <span className="flex-grow-1">{todo.text}</span>
          <Button variant="primary" onClick={() => setIsEditing(true)}>
            Modify
          </Button>
          <Button variant="danger" onClick={handleShow}>
            Delete
          </Button>
        </>
      )}

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Are you sure you want to delete this todo?</Modal.Title>
        </Modal.Header>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            No
          </Button>
          <Button variant="danger" onClick={() => handleDelete()}>
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Todo;
