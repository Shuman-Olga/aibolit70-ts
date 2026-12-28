"use client";

import Image from "next/image";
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
      <Snowflake className={styles.snowflakeLeft} size={30} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <div className={styles.greeting}>
            <Gift size={17} aria-hidden="true" />
            <span>С НОВЫМ ГОДОМ!</span>
          </div>
          <h2 className={styles.heading}>
            <CalendarDays size={22} aria-hidden="true" />
            График работы в новогодние праздники
          </h2>
          <div className={styles.schedule}>
            <div className={styles.scheduleItem}>
              <b>30 декабря — 4 января</b>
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
        <div className={styles.illustration}>
          <Image
            src="/images/new-year-characters.png"
            alt="Новогодние персонажи: снеговик и пингвинёнок у ёлки"
            width={420}
            height={300}
            priority
          />
        </div>
      </div>
      <Snowflake className={styles.snowflakeRight} size={36} aria-hidden="true" />
    </aside>
  );
}
