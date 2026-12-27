import { Settings } from 'lucide-react';
import { useState } from 'react';
import type { Theme } from '../App';

type ThemeProp = {
  setTheme: (theme: Theme) => void;
};

export function ThemeSetting({ setTheme }: ThemeProp) {
  const [rotated, setRotated] = useState(false);

  return (
    <>
      <Settings
        size={36}
        onClick={() => setRotated(!rotated)}
        color="black"
        className={`self-end mr-5 transition-transform duration-400 ease-in-out ${rotated ? 'rotate-90' : 'rotate-0'}`}
      />

      <div
        className={`bg-amber-200 w-50 h-min absolute top-20 right-10 transition-all duration-200 ease-in-out rounded-xl overflow-hidden
        
        ${rotated ? ' translate-0 opacity-100' : 'opacity-0 -translate-y-15 translate-x-15 scale-y-50 scale-x-30 pointer-events-none'}`}
      >
        <div
          onClick={() => setTheme('paper-white')}
          className="py-5 bg-white hover:bg-gray-200 active:bg-gray-300"
        >
          White
        </div>
        <div
          onClick={() => setTheme('paper-yellow')}
          className="py-5 bg-yellow-400 hover:bg-yellow-500 active:bg-yellow-600"
        >
          Yellow
        </div>
        <div
          onClick={() => setTheme('paper-kraft')}
          className="py-5 border-orange-100 hover:bg-orange-200 active:bg-orange-300"
        >
          Kraft
        </div>
      </div>
    </>
  );
}


{/* <Settings
          size={36}
          onClick={handleRotate}
          color="black"
          className={`self-end mr-5 transition-transform duration-400 ease-in-out ${rotated ? 'rotate-90' : 'rotate-0'} `} */}