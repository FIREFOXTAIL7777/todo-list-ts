import { Plus } from 'lucide-react';
import type { ChangeEvent, SubmitEvent } from 'react';

type AddTodoProps = {
  inputTask: string;
  handleInputSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  handleInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export function AddTodos({
  inputTask,
  handleInputSubmit,
  handleInputChange,
}: AddTodoProps) {
  return (
    <form onSubmit={handleInputSubmit} className="flex space-x-0.5 py-5">
      <input
        type="text"
        required
        value={inputTask}
        placeholder="Add todo"
        onChange={handleInputChange}
        className="bg-gray-50 outline-gray-700 rounded-lg w-full grow px-2 text-xs h-9"
      />

      <button
        type="submit"
        className="text-white text-xs bg-green-800 px-3 py-2 rounded-lg grow-0 h-9"
      >
        <Plus size={15} color="#ffffff" />
      </button>
    </form>
  );
}
