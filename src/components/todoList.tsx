import { GripVertical, Trash } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  Reorder,
  useDragControls,
  useMotionValue,
} from 'motion/react';
import {
  useRef,
  useState,
  type Dispatch,
  type PointerEvent,
  type RefObject,
  type SetStateAction,
} from 'react';
import { createPortal } from 'react-dom';
import type { List } from '../Utils/types';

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

interface TodoRowProps {
  text: string;
  onDelete: () => void;
  onDragStart?: (e: PointerEvent<HTMLDivElement>) => void;
}

// How one todo looks
function TodoRow({ text, onDelete, onDragStart }: TodoRowProps) {
  return (
    <div className="flex w-full">
      <div className="flex min-w-0 grow items-center text-start rounded-md bg-gray-800 py-2 pr-2 font-serif text-xs text-white">
        <div
          className="cursor-grab touch-none select-none p-1"
          onPointerDown={onDragStart}
        >
          <GripVertical size={25} />
        </div>
        <p className="line-clamp-2 wrap-break-word grow">{text}</p>

        <button
          type="button"
          onClick={onDelete}
          className="rounded-md px-3 text-red"
        >
          <Trash size={20} color="#e84a4a" />
        </button>
      </div>
    </div>
  );
}

// How one todo drags and animates
function TodoItem({ todo, onDelete, constraintsRef }: TodoItemProps) {
  const controls = useDragControls();
  const top = useMotionValue(0);
  const offset = useRef(0);
  const startBox = useRef(new DOMRect());
  const [dragBox, setDragBox] = useState<DOMRect | null>(null); // not null = dragging

  const startDrag = (e: PointerEvent<HTMLDivElement>) => {
    startBox.current = e.currentTarget.closest('li')!.getBoundingClientRect();
    offset.current = e.clientY - startBox.current.top;
    controls.start(e);
  };

  return (
    <>
      <Reorder.Item
        value={todo}
        dragListener={false}
        dragControls={controls}
        dragConstraints={constraintsRef}
        dragElastic={0.5}
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden"
        onDragStart={() => {
          top.set(startBox.current.top);
          setDragBox(startBox.current);
        }}
        onDrag={(_, info) =>
          top.set(info.point.y - window.scrollY - offset.current)
        }
        onDragEnd={() => setDragBox(null)}
      >
        <div className={dragBox ? 'invisible pb-1' : 'pb-1'}>
          <TodoRow
            text={todo.text}
            onDelete={onDelete}
            onDragStart={startDrag}
          />
        </div>
      </Reorder.Item>

      {/* Floating copy, so the container can't cut it */}
      {dragBox &&
        createPortal(
          <motion.div
            className="pointer-events-none fixed z-50 rounded-md shadow-2xl"
            style={{ top, left: dragBox.left, width: dragBox.width }}
            animate={{ scale: 1.07 }}
          >
            <TodoRow text={todo.text} onDelete={onDelete} />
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

  return (
    <>
      <Reorder.Group ref={listRef} axis="y" values={todos} onReorder={setTodos}>
        <AnimatePresence initial={false}>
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

      {todos.length === 0 && (
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          No current Todos
        </motion.h1>
      )}
    </>
  );
}
