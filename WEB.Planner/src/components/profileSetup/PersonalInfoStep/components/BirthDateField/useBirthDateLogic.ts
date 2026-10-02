import { useState, useEffect } from "react";
import { ProfileState } from "@/store/profile/useProfileStore";

interface Props {
  birthDate: string;
  setField: (key: keyof ProfileState, value: unknown) => void;
}

export const useBirthDateLogic = ({ birthDate, setField }: Props) => {
  const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const getDaysInMonth = (month: number, year: number) => {
    if (!month) return 31;
    return new Date(year || 2000, month, 0).getDate();
  };
  
  const currentYear = new Date().getFullYear();
  const YEARS = Array.from({ length: 100 }, (_, i) => currentYear - i);
  
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    if (!birthDate) {
      setYear("");
      return;
    }
    const [y, m, d] = birthDate.split("-");
    setYear(y ?? "");
    setMonth(m ? String(Number(m)) : "");
    setDay(d ? String(Number(d)) : "");
  }, [birthDate]);

  const daysInMonth = getDaysInMonth(Number(month), Number(year));
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const dayOptions = days.map((d) => ({
    value: String(d),
    label: String(d).padStart(2, "0"),
  }));

  const monthOptions = MONTHS.map((m, i) => ({
    value: String(i + 1),
    label: m,
  }));

  const yearOptions = YEARS.map((y) => ({
    value: String(y),
    label: String(y),
  }));

  const commitDate = (newDay: string, newMonth: string, newYear: string) => {
    if (!newDay || !newMonth || !newYear) return;
    const mm = String(newMonth).padStart(2, "0");
    const dd = String(newDay).padStart(2, "0");
    setField("birthDate", `${newYear}-${mm}-${dd}`);
  };

  const handleMonthChange = (val: string) => {
    const maxDays = getDaysInMonth(Number(val), Number(year));
    const adjustedDay = Number(day) > maxDays ? String(maxDays) : day;
    setMonth(val);
    setDay(adjustedDay);
    commitDate(adjustedDay, val, year);
  };

  const handleDayChange = (val: string) => {
    setDay(val);
    commitDate(val, month, year);
  };

  const handleYearChange = (val: string) => {
    setYear(val);
    commitDate(day, month, val);
  };

  return {
    day,
    handleDayChange,
    dayOptions,
    month,
    handleMonthChange,
    monthOptions,
    year,
    handleYearChange,
    yearOptions,
  };
};
