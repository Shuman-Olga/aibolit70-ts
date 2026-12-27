"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Clock3 } from "lucide-react";
import styles from "./holiday-schedule-banner.module.scss";

export function HolidayScheduleBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const now = new Date();
    const start = new Date(2026, 11, 27);
    const end = new Date(2027, 0, 11);
    setVisible(now >= start && now < end);
  }, []);

  if (!visible) return null;

  return (
    <aside className={styles.banner} aria-label="График работы в новогодние праздники">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <CalendarDays size={21} aria-hidden="true" />
          <strong>График работы в новогодние праздники</strong>
        </div>
        <div className={styles.schedule}>
          <span><b>31 декабря — 4 января</b> — выходные</span>
          <span><b>5 и 6 января</b> — работаем</span>
          <span><b>7 января</b> — выходной</span>
          <span><b>8 и 9 января</b> — работаем</span>
        </div>
        <div className={styles.note}>
          <Clock3 size={17} aria-hidden="true" />
          <span><b>С 11 января</b> — в обычном режиме</span>
        </div>
      </div>
    </aside>
  );
}
