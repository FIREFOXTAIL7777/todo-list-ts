import { ChevronDown, ChevronUp, Trash } from 'lucide-react';

interface TodoListProps {
  todos: string[];
  handleSortUp: (index: number) => void;
  handleSortDown: (index: number) => void;
  handleDeleteTodos: (index: number) => void;
}

export function TodoList({
  todos,
  handleSortUp,
  handleSortDown,
  handleDeleteTodos,
}: TodoListProps) {
  return (
    <>
      {todos.length === 0 ?
        <h1>No current Todos</h1>
      : todos.map((todo, index) => (
          <div key={index} className="flex">
            <div className="min-w-0 grow rounded-md bg-gray-800 p-2 text-start font-serif text-xs text-white">
              <p className="line-clamp-2 wrap-break-word">{todo}</p>
            </div>

            <button
              onClick={() => handleSortUp(index)}
              className="text-white bg-blue-900 px-2 rounded-md"
            >
              <ChevronUp size={15} color="#ffffff" />
            </button>

            <button
              onClick={() => handleSortDown(index)}
              className="text-white bg-blue-900 px-2 rounded-md"
            >
              <ChevronDown size={15} color="#ffffff" />
            </button>

            <button
              onClick={() => handleDeleteTodos(index)}
              className="text-white bg-red-800 px-2 rounded-md"
            >
              <Trash size={15} color="#ffffff" />
            </button>
          </div>
        ))
      }
    </>
  );
}
