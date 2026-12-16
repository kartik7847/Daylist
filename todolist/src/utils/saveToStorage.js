import { useState,useEffect } from "react";

export function useLocalStorage(key,initialValue){
  const[saveTask,setSaveTask] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initialValue;
  });
  useEffect(() => {
    localStorage.setItem(key,JSON.stringify(saveTask));
  },[key,saveTask])
  return [saveTask,setSaveTask];
}