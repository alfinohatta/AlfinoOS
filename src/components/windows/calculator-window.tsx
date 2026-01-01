'use client';
import { useState, useRef } from 'react';
import Draggable from 'react-draggable';
import { X, Minimize } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CalculatorIcon } from '@/lib/icons';

interface CalculatorWindowProps {
  onClose: () => void;
}

export default function CalculatorWindow({ onClose }: CalculatorWindowProps) {
  const nodeRef = useRef(null);
  const [display, setDisplay] = useState('0');
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const handleDigitClick = (digit: string) => {
    if (waitingForSecondOperand) {
      setDisplay(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const handleOperatorClick = (nextOperator: string) => {
    const inputValue = parseFloat(display);

    if (operator && !waitingForSecondOperand) {
      const result = calculate(firstOperand!, inputValue, operator);
      setDisplay(String(result));
      setFirstOperand(result);
    } else {
      setFirstOperand(inputValue);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };
  
  const calculate = (first: number, second: number, op: string) => {
    switch (op) {
      case '+': return first + second;
      case '-': return first - second;
      case '*': return first * second;
      case '/': return first / second;
      default: return second;
    }
  };

  const handleEqualsClick = () => {
    if (operator && firstOperand !== null) {
      const secondOperand = parseFloat(display);
      const result = calculate(firstOperand, secondOperand, operator);
      setDisplay(String(result));
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(false);
    }
  };

  const handleClearClick = () => {
    setDisplay('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const handleDecimalClick = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleSignClick = () => {
    setDisplay(String(parseFloat(display) * -1));
  };
  
  const handlePercentClick = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const CalcButton = ({
    children,
    onClick,
    className = '',
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
  }) => (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center justify-center text-xl rounded-md transition-colors duration-100 active:scale-95',
        'bg-gray-200/80 dark:bg-gray-700/60 hover:bg-gray-300/80 dark:hover:bg-gray-600/80',
        className
      )}
    >
      {children}
    </button>
  );

  return (
    <Draggable nodeRef={nodeRef} handle=".title-bar">
      <div
        ref={nodeRef}
        className={cn(
          'absolute glass-card shadow-2xl rounded-lg flex flex-col',
          'w-[340px] h-auto top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'
        )}
      >
        <div className="title-bar flex items-center h-10 bg-gray-100/80 dark:bg-gray-800/80 rounded-t-lg px-2 cursor-move flex-shrink-0">
          <div className="flex items-center gap-2 flex-grow">
            <CalculatorIcon className="h-4 w-4" />
            <span className="text-sm font-medium">Calculator</span>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={onClose}
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-gray-200 dark:hover:bg-gray-700">
              <Minimize className="h-4 w-4" />
            </button>
            <button
              onClick={onClose}
              className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-red-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex-grow bg-white/60 dark:bg-gray-800/60 p-4 rounded-b-lg">
          <div className="w-full h-20 bg-transparent text-right text-5xl font-light pr-2 flex items-end justify-end mb-4">
            {display}
          </div>
          <div className="grid grid-cols-4 grid-rows-5 gap-2 h-[300px]">
            <CalcButton onClick={handleClearClick} className="bg-gray-300 dark:bg-gray-600">AC</CalcButton>
            <CalcButton onClick={handleSignClick} className="bg-gray-300 dark:bg-gray-600">+/-</CalcButton>
            <CalcButton onClick={handlePercentClick} className="bg-gray-300 dark:bg-gray-600">%</CalcButton>
            <CalcButton onClick={() => handleOperatorClick('/')} className="bg-orange-400 text-white">÷</CalcButton>
            
            <CalcButton onClick={() => handleDigitClick('7')}>7</CalcButton>
            <CalcButton onClick={() => handleDigitClick('8')}>8</CalcButton>
            <CalcButton onClick={() => handleDigitClick('9')}>9</CalcButton>
            <CalcButton onClick={() => handleOperatorClick('*')} className="bg-orange-400 text-white">×</CalcButton>

            <CalcButton onClick={() => handleDigitClick('4')}>4</CalcButton>
            <CalcButton onClick={() => handleDigitClick('5')}>5</CalcButton>
            <CalcButton onClick={() => handleDigitClick('6')}>6</CalcButton>
            <CalcButton onClick={() => handleOperatorClick('-')} className="bg-orange-400 text-white">-</CalcButton>

            <CalcButton onClick={() => handleDigitClick('1')}>1</CalcButton>
            <CalcButton onClick={() => handleDigitClick('2')}>2</CalcButton>
            <CalcButton onClick={() => handleDigitClick('3')}>3</CalcButton>
            <CalcButton onClick={() => handleOperatorClick('+')} className="bg-orange-400 text-white">+</CalcButton>

            <CalcButton onClick={() => handleDigitClick('0')} className="col-span-2">0</CalcButton>
            <CalcButton onClick={handleDecimalClick}>.</CalcButton>
            <CalcButton onClick={handleEqualsClick} className="bg-orange-400 text-white">=</CalcButton>
          </div>
        </div>
      </div>
    </Draggable>
  );
}
