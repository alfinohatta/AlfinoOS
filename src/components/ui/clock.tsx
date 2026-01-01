'use client';

import { useState, useEffect } from 'react';

export default function Clock() {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setDate(now.toLocaleDateString([], { month: '2-digit', day: '2-digit', year: 'numeric' }));
    };

    updateClock();
    const timerId = setInterval(updateClock, 1000 * 60); // Update every minute

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="text-right text-xs leading-tight text-gray-700 dark:text-gray-300">
      <div>{time}</div>
      <div>{date}</div>
    </div>
  );
}
