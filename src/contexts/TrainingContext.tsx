import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Employee = { name: string; empId: string; image: string };

type Result = {
  score: number;
  total: number;
  accuracy: number;
  timeTaken: number;
};

type StoredRecord = {
  id: string;
  employee: Employee;
  result: Result;
  date: string;
};

type TrainingContextType = {
  employee: Employee | null;
  result: Result | null;
  isReady: boolean;

  setEmployee: (data: Employee) => void;
  setResult: (data: Result) => void;

  startTimer: () => void;
  stopTimer: () => number;

  saveResultDirect: (result: Result) => Promise<void>; // ✅ NEW
  reset: () => void;
};

const STORAGE_KEY = "sop_sequencing";

export const TrainingContext = createContext<TrainingContextType>(
  {} as TrainingContextType
);

export const TrainingProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [startTime, setStartTime] = useState<number | null>(null);
  const [employee, setEmployeeState] = useState<Employee | null>(null);
  const [result, setResultState] = useState<Result | null>(null);
  const [isReady, setIsReady] = useState(false);

  /* ================= LOAD ================= */

  useEffect(() => {
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);

        if (stored) {
          const parsed: StoredRecord[] = JSON.parse(stored);

          if (parsed.length > 0) {
            const latest = parsed[0];
            setEmployeeState(latest.employee);
            setResultState(latest.result);
          }
        }
      } catch (e) {
        console.log("Load error:", e);
      }

      setIsReady(true);
    };

    load();
  }, []);

  /* ================= TIMER ================= */

  const startTimer = () => {
    setStartTime(Date.now());
  };

  const stopTimer = () => {
    if (!startTime) return 0;
    return Math.floor((Date.now() - startTime) / 1000);
  };

  /* ================= SETTERS ================= */

  const setEmployee = (data: Employee) => {
    setEmployeeState(data);
  };

  const setResult = (data: Result) => {
    setResultState(data);
  };

  /* ================= SAVE (FIXED) ================= */

  const saveResultDirect = async (resultData: Result) => {
    if (!employee || !resultData) {
      console.log("❌ Save blocked:", { employee, resultData });
      return;
    }

    try {
      const existing = await AsyncStorage.getItem(STORAGE_KEY);
      const parsed: StoredRecord[] = existing ? JSON.parse(existing) : [];

      const filtered = parsed.filter(
        (item) => item.employee.empId !== employee.empId
      );

      const newRecord: StoredRecord = {
        id: employee.empId,
        employee,
        result: resultData,
        date: new Date().toISOString(),
      };

      const updated = [newRecord, ...filtered];

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

      console.log("✅ SAVED:", updated);
    } catch (e) {
      console.log("Save error:", e);
    }
  };

  /* ================= RESET ================= */

  const reset = () => {
    setEmployeeState(null);
    setResultState(null);
  };

  return (
    <TrainingContext.Provider
      value={{
        employee,
        result,
        isReady,
        setEmployee,
        setResult,
        startTimer,
        stopTimer,
        saveResultDirect,
        reset,
      }}
    >
      {children}
    </TrainingContext.Provider>
  );
};