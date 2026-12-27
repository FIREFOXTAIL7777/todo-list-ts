import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { usePersistedState } from './hooks/usePersistedState';
import { TodoList } from './components/todoList';
import { AddTodos } from './components/addTodos';
import { ThemeSetting } from './components/themeSetting';

export type Theme = 'paper-white' | 'paper-yellow' | 'paper-kraft';

function App() {
  const [inputTask, setInputTask] = useState('');
  const [todos, setTodos] = usePersistedState('todos', ['Welcome to todos']);
  // const [theme, setTheme] = useState<Theme>('paper-white');
  const [theme, setTheme] = usePersistedState<Theme>('theme', 'paper-white');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setInputTask(e.target.value);
  };

  const handleInputSubmit = (e: SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const newTask = inputTask;
    if (newTask.trim() !== '') {
      setTodos((t) => [...t, inputTask]);
      setInputTask('');
    }
  };

  const handleDeleteTodos = (index: number): void => {
    const updatedTodos = todos.filter((_, i) => i != index);

    setTodos(updatedTodos);
  };

  const handleSortUp = (index: number): void => {
    if (index > 0) {
      const updatedTodo = [...todos];
      [updatedTodo[index], updatedTodo[index - 1]] = [
        updatedTodo[index - 1],
        updatedTodo[index],
      ];

      setTodos(updatedTodo);
    }
  };

  const handleSortDown = (index: number): void => {
    if (index < todos.length - 1) {
      const updatedTodo = [...todos];
      [updatedTodo[index + 1], updatedTodo[index]] = [
        updatedTodo[index],
        updatedTodo[index + 1],
      ];

      setTodos(updatedTodo);
    }
  };

  return (
    <div
      className={`${theme} h-screen flex flex-col items-center justify-center space-y-8 text-center `}
    >
      <ThemeSetting setTheme={setTheme} />

      <h1 className="text-3xl text-black font-mono">
        Todo List Using React Ts
      </h1>

      <div className=" h-[70%] w-[90%] rounded-2xl px-5 pb-5 border flex flex-col">
        <AddTodos
          inputTask={inputTask}
          handleInputSubmit={handleInputSubmit}
          handleInputChange={handleInputChange}
        />

        <div className="space-y-2 overflow-y-auto scrollbar-thumb-amber-100 scrollbar-thin scroll-smooth h-full ">
          <TodoList
            todos={todos}
            handleSortUp={handleSortUp}
            handleSortDown={handleSortDown}
            handleDeleteTodos={handleDeleteTodos}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
