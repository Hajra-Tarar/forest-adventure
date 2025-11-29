import { useEffect } from "react";
import { useAudio } from "../../lib/stores/useAudio";

interface AnimalProps {
  isCompleted: boolean;
}

// Storybook-style Owl - simplified
export function Owl({ isCompleted }: AnimalProps) {
  const { playSuccess } = useAudio();
  
  useEffect(() => {
    if (isCompleted) {
      playSuccess();
    }
  }, [isCompleted, playSuccess]);
  
  return (
    <div className="relative">
      <div className="relative w-32 h-40">
        {/* Simple body */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-28 h-32 bg-amber-700 rounded-full"></div>
        
        {/* Simple belly */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-24 bg-amber-200 rounded-full"></div>
        
        {/* Simple head */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-amber-700 rounded-full"></div>
        
        {/* Large eyes */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <div className="w-5 h-5 bg-black rounded-full"></div>
          </div>
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <div className="w-5 h-5 bg-black rounded-full"></div>
          </div>
        </div>
        
        {/* Simple beak */}
        <div className="absolute top-14 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[12px] border-t-orange-400"></div>
      </div>
    </div>
  );
}

// Storybook-style Bear - simplified
export function Bear({ isCompleted }: AnimalProps) {
  const { playSuccess } = useAudio();
  
  useEffect(() => {
    if (isCompleted) {
      playSuccess();
    }
  }, [isCompleted, playSuccess]);
  
  return (
    <div className="relative">
      <div className="relative w-32 h-44">
        {/* Simple body */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-28 h-36 bg-amber-800 rounded-full"></div>
        
        {/* Simple belly */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-28 bg-amber-500 rounded-full"></div>
        
        {/* Simple head */}
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-amber-800 rounded-full"></div>
        
        {/* Round ears */}
        <div className="absolute top-0 left-4 w-8 h-8 bg-amber-800 rounded-full"></div>
        <div className="absolute top-0 right-4 w-8 h-8 bg-amber-800 rounded-full"></div>
        
        {/* Simple snout */}
        <div className="absolute top-14 left-1/2 transform -translate-x-1/2 w-14 h-12 bg-amber-600 rounded-full"></div>
        
        {/* Simple nose */}
        <div className="absolute top-18 left-1/2 transform -translate-x-1/2 w-6 h-5 bg-black rounded-full"></div>
        
        {/* Simple eyes */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 flex gap-3">
          <div className="w-4 h-4 bg-black rounded-full"></div>
          <div className="w-4 h-4 bg-black rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

// Storybook-style Frog - simplified
export function Frog({ isCompleted }: AnimalProps) {
  const { playSuccess } = useAudio();
  
  useEffect(() => {
    if (isCompleted) {
      playSuccess();
    }
  }, [isCompleted, playSuccess]);
  
  return (
    <div className="relative">
      <div className="relative w-32 h-32">
        {/* Simple body */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-20 bg-green-500 rounded-full"></div>
        
        {/* Simple belly */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-16 bg-green-200 rounded-full"></div>
        
        {/* Big eyes on top */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 flex gap-4">
          <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
            <div className="w-6 h-6 bg-yellow-200 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-black rounded-full"></div>
            </div>
          </div>
          <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
            <div className="w-6 h-6 bg-yellow-200 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-black rounded-full"></div>
            </div>
          </div>
        </div>
        
        {/* Simple smile */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-16 h-1.5 bg-green-800 rounded-full"></div>
      </div>
    </div>
  );
}

// Storybook-style Lion - simplified
export function Lion({ isCompleted }: AnimalProps) {
  const { playSuccess } = useAudio();
  
  useEffect(() => {
    if (isCompleted) {
      playSuccess();
    }
  }, [isCompleted, playSuccess]);
  
  return (
    <div className="relative">
      <div className="relative w-32 h-40">
        {/* Simple mane */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-orange-400 rounded-full"></div>
        
        {/* Simple face */}
        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-yellow-500 rounded-full"></div>
        
        {/* Simple eyes */}
        <div className="absolute top-10 left-1/2 transform -translate-x-1/2 flex gap-3">
          <div className="w-4 h-4 bg-black rounded-full"></div>
          <div className="w-4 h-4 bg-black rounded-full"></div>
        </div>
        
        {/* Simple nose */}
        <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-black"></div>
        
        {/* Simple body */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-16 bg-yellow-500 rounded-full"></div>
      </div>
    </div>
  );
}

// Storybook-style Squirrel - simplified
export function Squirrel({ isCompleted }: AnimalProps) {
  const { playSuccess } = useAudio();
  
  useEffect(() => {
    if (isCompleted) {
      playSuccess();
    }
  }, [isCompleted, playSuccess]);
  
  return (
    <div className="relative">
      <div className="relative w-32 h-40">
        {/* Big fluffy tail */}
        <div className="absolute top-0 right-0 w-20 h-36 bg-orange-600 rounded-full opacity-80"></div>
        
        {/* Simple body */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-28 bg-orange-700 rounded-full"></div>
        
        {/* Simple belly */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-20 bg-orange-300 rounded-full"></div>
        
        {/* Simple head */}
        <div className="absolute top-8 left-6 w-16 h-16 bg-orange-700 rounded-full"></div>
        
        {/* Round ears */}
        <div className="absolute top-6 left-4 w-6 h-6 bg-orange-700 rounded-full"></div>
        <div className="absolute top-6 left-14 w-6 h-6 bg-orange-700 rounded-full"></div>
        
        {/* Simple eyes */}
        <div className="absolute top-12 left-8 flex gap-2">
          <div className="w-3 h-3 bg-black rounded-full"></div>
          <div className="w-3 h-3 bg-black rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

// Storybook-style Bunny - simplified
export function Bunny({ isCompleted }: AnimalProps) {
  const { playSuccess } = useAudio();
  
  useEffect(() => {
    if (isCompleted) {
      playSuccess();
    }
  }, [isCompleted, playSuccess]);
  
  return (
    <div className="relative">
      <div className="relative w-28 h-40">
        {/* Long ears */}
        <div className="absolute top-0 left-6 w-6 h-20 bg-gray-400 rounded-full"></div>
        <div className="absolute top-0 right-6 w-6 h-20 bg-gray-400 rounded-full"></div>
        
        {/* Inner ears */}
        <div className="absolute top-2 left-7 w-4 h-16 bg-pink-200 rounded-full"></div>
        <div className="absolute top-2 right-7 w-4 h-16 bg-pink-200 rounded-full"></div>
        
        {/* Simple head */}
        <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gray-400 rounded-full"></div>
        
        {/* Simple eyes */}
        <div className="absolute top-16 left-1/2 transform -translate-x-1/2 flex gap-3">
          <div className="w-4 h-4 bg-black rounded-full"></div>
          <div className="w-4 h-4 bg-black rounded-full"></div>
        </div>
        
        {/* Simple nose */}
        <div className="absolute top-22 left-1/2 transform -translate-x-1/2 w-3 h-2 bg-pink-400 rounded-full"></div>
        
        {/* Simple body */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-12 bg-gray-400 rounded-full"></div>
      </div>
    </div>
  );
}
