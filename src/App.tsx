import { useEffect, useState, type ChangeEvent } from "react";
import "./App.css";
import { AppLayout } from "./components/AppLayout";
import { CounterSettings } from "./components/CounterSettings";
import { CounterPanel } from "./components/CounterPanel";

const localStorageStartKey = "minValue";
const localStorageMaxKey = "maxValue";

function readInitialFromLocalStorage(): {
  startValue: number;
  maxValue: number;
} {
  try {
    const rawStart = localStorage.getItem(localStorageStartKey);
    const rawMax = localStorage.getItem(localStorageMaxKey);
    const startValue = rawStart !== null ? JSON.parse(rawStart) : 0;
    const maxValue = rawMax !== null ? JSON.parse(rawMax) : 5;
    if (
      typeof startValue !== "number" ||
      typeof maxValue !== "number" ||
      !Number.isFinite(startValue) ||
      !Number.isFinite(maxValue) ||
      startValue < 0 ||
      maxValue < 0 ||
      startValue >= maxValue
    ) {
      return { startValue: 0, maxValue: 5 };
    }
    return { startValue, maxValue };
  } catch {
    return { startValue: 0, maxValue: 5 };
  }
}

const initialFromLS = readInitialFromLocalStorage();

function App() {
  const [startValue, setStartValue] = useState(initialFromLS.startValue);
  const [maxValue, setMaxValue] = useState(initialFromLS.maxValue);
  const [isSettingMode, setIsSettingMode] = useState(false);
  const [currentValue, setCurrentValue] = useState(initialFromLS.startValue);

  useEffect(() => {
    localStorage.setItem(localStorageStartKey, JSON.stringify(startValue));
    localStorage.setItem(localStorageMaxKey, JSON.stringify(maxValue));
  }, [startValue, maxValue]);

  const isMaxValue = currentValue === maxValue;
  const isIncorrectMax = maxValue < 0 || maxValue <= startValue;
  const isIncorrectStart = startValue < 0 || maxValue <= startValue;
  const isIncorrectValue = isIncorrectMax || isIncorrectStart;

  function handleChangeStartValue(e: ChangeEvent<HTMLInputElement>) {
    setStartValue(Number(e.currentTarget.value));
    setIsSettingMode(true);
  }

  function handleMaxValue(e: ChangeEvent<HTMLInputElement>) {
    setMaxValue(Number(e.currentTarget.value));
    setIsSettingMode(true);
  }

  function handleSetBtnClick() {
    setCurrentValue(startValue);
    setIsSettingMode(false);
  }

  function handleIncBtnClick() {
    setCurrentValue((cur) => cur + 1);
  }

  function handleResetBtnClick() {
    setCurrentValue(startValue);
  }

  function handleSetSettingMode() {
    setIsSettingMode(true);
  }
  return (
    <AppLayout>
      {isSettingMode ? (
        <CounterSettings
          isIncorrectMax={isIncorrectMax}
          maxValue={maxValue}
          onChangeMaxValue={handleMaxValue}
          isIncorrectStart={isIncorrectStart}
          startValue={startValue}
          onChangeStartValue={handleChangeStartValue}
          isSettingMode={isSettingMode}
          onSetBtnClick={handleSetBtnClick}
        />
      ) : (
        <CounterPanel
          isIncorrectValue={isIncorrectValue}
          isMaxValue={isMaxValue}
          currentValue={currentValue}
          isSettingMode={isSettingMode}
          onIncBtnClick={handleIncBtnClick}
          onResetBtnClick={handleResetBtnClick}
          onSetSettingMode={handleSetSettingMode}
        />
      )}
    </AppLayout>
  );
}

export default App;
