import { useRecoilState, useRecoilValue } from 'recoil';
import { todoFilterState } from '../atoms/todoAtoms';
import { todoStatsState } from '../selectors/todoSelectors';

function TodoFilter() {
  const [filter, setFilter] = useRecoilState(todoFilterState);
  const stats = useRecoilValue(todoStatsState);

  return (
    <div className="todo-filter">
      <div className="filter-buttons">
        <button
          className={`filter-button ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Todas ({stats.totalNum})
        </button>
        <button
          className={`filter-button ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pendentes ({stats.totalPendingNum})
        </button>
        <button
          className={`filter-button ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Concluídas ({stats.totalCompletedNum})
        </button>
      </div>
    </div>
  );
}

export default TodoFilter;
