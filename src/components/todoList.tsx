import { GripVertical, Trash } from 'lucide-react';
import {
  AnimatePresence,
  Reorder,
  useDragControls,
  motion,
  useMotionValue,
} from 'motion/react';
import {
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
  type RefObject,
} from 'react';
import type { List } from '../Utils/types';
import { createPortal } from 'react-dom';

interface TodoListProps {
  todos: List[];
  setTodos: Dispatch<SetStateAction<List[]>>;
  handleDeleteTodos: (id: string) => void;
}

interface TodoItemProps {
  todo: List;
  onDelete: () => void;
  constraintsRef: RefObject<HTMLUListElement | null>;
}

function TodoItem({ todo, onDelete, constraintsRef }: TodoItemProps) {
  const controls = useDragControls();
  const [box, setBox] = useState<DOMRect | null>(null); // not null = dragging
  const top = useMotionValue(0);
  const start = useRef({ box: new DOMRect(), offset: 0 });

  const row = (
    <div className="flex w-full">
      <div className="flex min-w-0 grow items-center rounded-md bg-gray-800 py-2 pr-2 font-serif text-xs text-white">
        <div
          className="cursor-grab touch-none select-none px-1"
          onPointerDown={(e) => {
            const rect = e.currentTarget.closest('li')!.getBoundingClientRect();
            start.current = { box: rect, offset: e.clientY - rect.top };
            controls.start(e);
          }}
        >
          <GripVertical size={20} />
        </div>
        <p className="line-clamp-2 wrap-break-word">{todo.text}</p>
      </div>
      <button
        onClick={onDelete}
        className="rounded-md bg-red-800 px-2 text-white"
      >
        <Trash size={15} />
      </button>
    </div>
  );

  return (
    <>
      <Reorder.Item
        value={todo}
        dragListener={false}
        dragControls={controls}
        dragConstraints={constraintsRef}
        dragElastic={0}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onDragStart={() => {
          top.set(start.current.box.top);
          setBox(start.current.box);
        }}
        onDrag={(_, info) =>
          top.set(info.point.y - window.scrollY - start.current.offset)
        }
        onDragEnd={() => setBox(null)}
      >
        <div className={box ? 'invisible' : ''}>{row}</div>
      </Reorder.Item>

      {box &&
        createPortal(
          <motion.div
            className="pointer-events-none fixed z-50 rounded-md"
            style={{ top, left: box.left, width: box.width }}
            animate={{ scale: 1.1, boxShadow: '0 15px 30px rgba(0,0,0,0.4)' }}
          >
            {row}
          </motion.div>,
          document.body,
        )}
    </>
  );
}

export function TodoList({
  todos,
  setTodos,
  handleDeleteTodos,
}: TodoListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  if (todos.length === 0) return <h1>No current Todos</h1>;
  return (
    <>
      <Reorder.Group
        values={todos}
        onReorder={setTodos}
        axis="y"
        ref={listRef}
        className="grid space-y-1"
      >
        <AnimatePresence>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              constraintsRef={listRef}
              onDelete={() => handleDeleteTodos(todo.id)}
            />
          ))}
        </AnimatePresence>
      </Reorder.Group>
    </>
  );
}
