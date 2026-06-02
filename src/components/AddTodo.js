import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";

const AddTodo = ({ todos, setTodos }) => {
  const [show, setShow] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [newTodo, setNewTodo] = useState("");

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleAddTodo = () => {
    if (newTodo.trim() !== "") {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: newTodo.trim(),
          completed: false,
        },
      ]);
      setNewTodo("");
      handleClose();
    } else {
      setShowAlert(true);
    }
  };

  return (
    <div className="d-flex justify-content-center my-3">
      <Button variant="primary" onClick={handleShow}>
        Add Todo
      </Button>

      <Modal
        show={show}
        onHide={() => {
          setNewTodo("");
          setShowAlert(false);
          handleClose();
        }}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Add Todo</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Enter a new todo item"
                value={newTodo}
                onChange={(e) => {
                  setNewTodo(e.target.value);
                  setShowAlert(false);
                }}
              />
            </Form.Group>
            {showAlert && (
              <Alert variant="danger">Please enter a todo item.</Alert>
            )}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => {
              setNewTodo("");
              setShowAlert(false);
              handleClose();
            }}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              handleAddTodo();
            }}
          >
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AddTodo;
