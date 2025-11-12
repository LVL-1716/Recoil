import { useRecoilValue } from 'recoil';
import { filteredTodoListState } from '../selectors/todoSelectors';
import TodoItem from './TodoItem';

function TodoList() {
  const filteredTodos = useRecoilValue(filteredTodoListState);

  return (
    <div className="todo-list-container">
      {filteredTodos.length === 0 ? (
        <p className="empty-message">Nenhuma tarefa encontrada</p>
      ) : (
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;
