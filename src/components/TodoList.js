import Todo from './Todo'

const TodoList = ({ todos, toggleTodo, deleteTodo, modifyTodo }) => {
  return (
    <div className="container">
      {todos.map(todo => (
        <Todo key={todo.id} todo={todo} toggleTodo={toggleTodo} deleteTodo={deleteTodo} modifyTodo={modifyTodo} />
      ))}
    </div>
  )
}

export default TodoList