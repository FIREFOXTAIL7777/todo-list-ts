import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { usePersistedState } from './hooks/usePersistedState';
import { TodoList } from './components/todoList';
import { AddTodos } from './components/addTodos';
import SimpleListMenu from './components/MenuTemplate';
import type { List } from './Utils/types';
import { motion } from 'motion/react';

export type Theme = 'paper-white' | 'paper-yellow' | 'paper-kraft';

function App() {
  const [inputTask, setInputTask] = useState('');
  const [todos, setTodos] = usePersistedState<List[]>('todos', []);
  const [theme, setTheme] = usePersistedState<Theme>('theme', 'paper-white');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setInputTask(e.target.value);
  };

  const handleInputSubmit = (e: SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (inputTask.trim() !== '') {
      const newTask: List = { id: crypto.randomUUID(), text: inputTask.trim() };

      setTodos((prev) => [...prev, newTask]);
      setInputTask('');
    }
  };

  const handleDeleteTodos = (id: string): void => {
    const updatedTodos = todos.filter((todo) => todo.id != id);

    setTodos(updatedTodos);
  };

  return (
    <div
      className={`${theme} h-screen flex flex-col items-center justify-center space-y-8 text-center `}
    >
      <SimpleListMenu setTheme={setTheme} />

      <h1 className="text-3xl text-black font-mono">
        Todo List Using React Ts
      </h1>

      <div className=" h-[70%] w-[90%] md:w-[50%] rounded-2xl px-5 pb-5 border flex flex-col">
        <AddTodos
          inputTask={inputTask}
          handleInputSubmit={handleInputSubmit}
          handleInputChange={handleInputChange}
        />

        <motion.div
          layoutScroll
          className="h-full overflow-y-auto scroll-smooth p-2 scrollbar-thin scrollbar-thumb-amber-100"
        >
          <TodoList
            todos={todos}
            handleDeleteTodos={handleDeleteTodos}
            setTodos={setTodos}
          />
        </motion.div>
      </div>
    </div>
  );
}

export default App;
