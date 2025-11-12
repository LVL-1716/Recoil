import { useRecoilState } from 'recoil';
import { todoListState } from '../atoms/todoAtoms';

function TodoItem({ todo }) {
  const [todoList, setTodoList] = useRecoilState(todoListState);

  const toggleComplete = () => {
    setTodoList((oldList) =>
      oldList.map((item) =>
        item.id === todo.id ? { ...item, isCompleted: !item.isCompleted } : item
      )
    );
  };

  const deleteTodo = () => {
    setTodoList((oldList) => oldList.filter((item) => item.id !== todo.id));
  };

  return (
    <li className={`todo-item ${todo.isCompleted ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.isCompleted}
          onChange={toggleComplete}
          className="todo-checkbox"
        />
        <span className="todo-text">{todo.text}</span>
      </div>
      <button onClick={deleteTodo} className="delete-button">
        Remover
      </button>
    </li>
  );
}

export default TodoItem;
