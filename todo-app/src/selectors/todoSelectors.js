import { selector } from 'recoil';
import { todoListState, todoFilterState } from '../atoms/todoAtoms';

// Seletor para retornar tarefas filtradas
export const filteredTodoListState = selector({
  key: 'filteredTodoListState',
  get: ({ get }) => {
    const filter = get(todoFilterState);
    const list = get(todoListState);

    switch (filter) {
      case 'completed':
        return list.filter((todo) => todo.isCompleted);
      case 'pending':
        return list.filter((todo) => !todo.isCompleted);
      default:
        return list;
    }
  },
});

// Seletor para estatísticas das tarefas
export const todoStatsState = selector({
  key: 'todoStatsState',
  get: ({ get }) => {
    const list = get(todoListState);
    const totalNum = list.length;
    const totalCompletedNum = list.filter((todo) => todo.isCompleted).length;
    const totalPendingNum = totalNum - totalCompletedNum;

    return {
      totalNum,
      totalCompletedNum,
      totalPendingNum,
    };
  },
});
