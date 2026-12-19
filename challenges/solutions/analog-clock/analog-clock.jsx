import { useEffect, useState } from 'react';
import { getTimeInAngles } from './utils';
import { Digits } from './components/digits';
import { Ticks } from './components/ticks';

import styles from './style.module.css';

const AnalogClock = () => {
  const [angles, setAngles] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const setClockHands = () => {
      setAngles(getTimeInAngles(new Date()));
    };

    setClockHands();
    const timer=setInterval(setClockHands, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className={styles.clock} style={{ overflow: 'hidden' }}>
      <div className={styles.bgImg} style={{background:"linear-gradient(140deg,#8295ad,#e2e7ec)"}} />
      <Ticks />
      <Digits />

      <div className={styles.centerConnector}></div>
      <div className={styles.hoursHand} style={{ rotate: `${angles.hours}deg` }}></div>
      <div className={styles.minutesHand} style={{ rotate: `${angles.minutes}deg` }}></div>
      <div className={styles.secondsHand} style={{ rotate: `${angles.seconds}deg` }}></div>
    </div>
  );
};

export default AnalogClock;
