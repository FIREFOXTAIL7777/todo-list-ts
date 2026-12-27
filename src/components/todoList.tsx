import { GripVertical, Trash } from 'lucide-react';
import { Reorder, useDragControls } from 'motion/react';
import { type Dispatch, type SetStateAction } from 'react';

interface TodoListProps {
  todos: string[];
  setTodos: Dispatch<SetStateAction<string[]>>;
  handleDeleteTodos: (index: number) => void;
}

interface TodoItemProps {
  todo: string;
  onDelete: () => void;
}

function TodoItem({ todo, onDelete }: TodoItemProps) {
  const controls = useDragControls();
  return (
    <Reorder.Item value={todo} dragListener={false} dragControls={controls}>
      <div className="flex space-y-1">
        <div className="min-w-0 grow rounded-md bg-gray-800 py-2 text-start font-serif text-xs text-white flex items-center">
          <div
            className="reorder-handle cursor-grab px-1"
            onPointerDown={(e) => controls.start(e)}
          >
            <GripVertical size={20} color="#ffffff" />
          </div>
          <p className="line-clamp-2 wrap-break-word">{todo}</p>
        </div>

        <button
          onClick={onDelete}
          className="text-white bg-red-800 px-2 rounded-md"
        >
          <Trash size={15} color="#ffffff" />
        </button>
      </div>
    </Reorder.Item>
  );
}

export function TodoList({
  todos,
  setTodos,
  handleDeleteTodos,
}: TodoListProps) {
  if (todos.length === 0) return <h1>No current Todos</h1>;
  return (
    <>
      <Reorder.Group values={todos} onReorder={setTodos}>
        {todos.map((todo, index) => (
          <TodoItem
            key={todo}
            todo={todo}
            onDelete={() => handleDeleteTodos(index)}
          />
        ))}
      </Reorder.Group>
    </>
  );
}
