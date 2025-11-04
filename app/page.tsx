'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <main className={styles.main}>
      <div className={`${styles.hero} ${loaded ? styles.fadeIn : ''}`}>
        <div className={styles.imageContainer}>
          <div className={styles.photoPlaceholder}>
            <div className={styles.counter}>
              <div className={styles.papers}>📄</div>
              <div className={styles.calculator}>🔢</div>
              <div className={styles.ledger}>📖</div>
              <div className={styles.owner}>
                <div className={styles.ownerFace}>😩</div>
                <div className={styles.scratchHead}>🤔</div>
              </div>
              <div className={styles.clutter}>
                <div className={styles.stack}>📚</div>
                <div className={styles.pen}>✏️</div>
                <div className={styles.receipts}>🧾</div>
              </div>
            </div>
          </div>

          <div className={styles.textOverlay}>
            <div className={styles.quoteBox}>
              <p className={styles.quote}>
                "Every evening… the same question —"
              </p>
              <h1 className={styles.mainText}>
                'Aaj ka hisaab<br />kidhar gaya?'
              </h1>
              <p className={styles.emoji}>😩</p>
            </div>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.emotionSection}>
            <h2 className={styles.emotionTitle}>Sound Familiar?</h2>
            <p className={styles.emotionText}>
              Every autoparts shop owner knows this pain. Papers everywhere.
              Calculator in hand. Ledger that never adds up. And at the end of
              the day, the same frustrating question...
            </p>
          </div>

          <div className={styles.problemList}>
            <div className={styles.problemItem}>
              <span className={styles.problemIcon}>📋</span>
              <div>
                <h3>Lost Bills & Receipts</h3>
                <p>Where did that invoice go?</p>
              </div>
            </div>
            <div className={styles.problemItem}>
              <span className={styles.problemIcon}>🤯</span>
              <div>
                <h3>Mental Stress</h3>
                <p>Sleepless nights worrying about accounts</p>
              </div>
            </div>
            <div className={styles.problemItem}>
              <span className={styles.problemIcon}>⏰</span>
              <div>
                <h3>Wasted Hours</h3>
                <p>Counting stock manually every evening</p>
              </div>
            </div>
            <div className={styles.problemItem}>
              <span className={styles.problemIcon}>💸</span>
              <div>
                <h3>Money Leaks</h3>
                <p>Can't track where profits are going</p>
              </div>
            </div>
          </div>

          <div className={styles.ctaSection}>
            <h2 className={styles.ctaTitle}>
              Tired of This Daily Struggle?
            </h2>
            <p className={styles.ctaSubtitle}>
              There's a better way to manage your autoparts inventory
            </p>
            <button className={styles.ctaButton}>
              Show Me The Solution
            </button>
            <p className={styles.ctaNote}>
              Join 1,000+ autoparts shops who said goodbye to manual headaches
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
