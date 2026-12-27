"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Clock3, Gift, Snowflake } from "lucide-react";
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
      <Snowflake className={styles.snowflakeLeft} size={34} aria-hidden="true" />
      <Snowflake className={styles.snowflakeRight} size={42} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.topline}>
          <span className={styles.greeting}><Gift size={16} aria-hidden="true" /> С НОВЫМ ГОДОМ!</span>
          <span className={styles.heading}>
            <CalendarDays size={22} aria-hidden="true" />
            <strong>График работы в новогодние праздники</strong>
          </span>
        </div>
        <div className={styles.schedule}>
          <div className={styles.scheduleItem}>
            <b>31 декабря — 4 января</b>
            <span className={styles.dayOff}>Выходные</span>
          </div>
          <div className={styles.scheduleItem}>
            <b>5 и 6 января</b>
            <span className={styles.workDay}>Работаем</span>
          </div>
          <div className={styles.scheduleItem}>
            <b>7 января</b>
            <span className={styles.dayOff}>Выходной</span>
          </div>
          <div className={styles.scheduleItem}>
            <b>8 и 9 января</b>
            <span className={styles.workDay}>Работаем</span>
          </div>
          <div className={styles.scheduleItem}>
            <b>10 января, воскресенье</b>
            <span className={styles.dayOff}>Выходной</span>
          </div>
        </div>
        <div className={styles.note}>
          <Clock3 size={18} aria-hidden="true" />
          <span><b>С 11 января</b> — работаем в обычном режиме</span>
        </div>
      </div>
    </aside>
  );
}
