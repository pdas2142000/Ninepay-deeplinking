'use client';

import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Background elements */}
      <div className={styles.bgOrb1} />
      <div className={styles.bgOrb2} />
      <div className={styles.bgGrid} />

      {/* Nav */}
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>N</span>
          <span className={styles.logoText}>ninepay</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Now available worldwide
        </div>

        <h1 className={styles.headline}>
          Money moves<br />
          <span className={styles.headlineAccent}>at your speed.</span>
        </h1>

        <p className={styles.subline}>
          Send, receive, and manage your finances with confidence.
          Ninepay is the smarter way to handle every transaction.
        </p>

        {/* Download Buttons */}
        <div className={styles.downloadRow}>
          <a
            href="https://apps.apple.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.downloadBtn} ${styles.appleBtn}`}
          >
            <AppleIcon />
            <div className={styles.btnText}>
              <span className={styles.btnSub}>Download on the</span>
              <span className={styles.btnMain}>App Store</span>
            </div>
          </a>

          <a
            href="https://play.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.downloadBtn} ${styles.googleBtn}`}
          >
            <GooglePlayIcon />
            <div className={styles.btnText}>
              <span className={styles.btnSub}>Get it on</span>
              <span className={styles.btnMain}>Google Play</span>
            </div>
          </a>
        </div>

        <p className={styles.platformNote}>Free to download · Available on iOS 15+ & Android 9+</p>
      </section>

      {/* Phone Mockup */}
      <div className={styles.phoneWrap}>
        <div className={styles.phoneMockup}>
          <div className={styles.phoneScreen}>
            <div className={styles.phoneStatusBar}>
              <span>9:41</span>
              <span className={styles.statusIcons}>
                <SignalIcon />
                <WifiIcon />
                <BatteryIcon />
              </span>
            </div>
            <div className={styles.phoneContent}>
              <div className={styles.phoneGreet}>Good morning ✦</div>
              <div className={styles.phoneBalance}>
                <div className={styles.balanceLabel}>Total Balance</div>
                <div className={styles.balanceAmount}>₹ 84,290<span>.50</span></div>
              </div>
              <div className={styles.phoneCards}>
                <div className={`${styles.phoneCard} ${styles.cardGreen}`}>
                  <span>↑ Sent</span>
                  <strong>₹12,400</strong>
                </div>
                <div className={`${styles.phoneCard} ${styles.cardBlue}`}>
                  <span>↓ Received</span>
                  <strong>₹31,200</strong>
                </div>
              </div>
              <div className={styles.phoneTransactions}>
                <div className={styles.txRow}>
                  <div className={styles.txIcon}>🛒</div>
                  <div className={styles.txInfo}>
                    <span>Grocery Store</span>
                    <small>Today, 2:15 PM</small>
                  </div>
                  <span className={styles.txAmt}>−₹840</span>
                </div>
                <div className={styles.txRow}>
                  <div className={styles.txIcon}>🏠</div>
                  <div className={styles.txInfo}>
                    <span>Rent Payment</span>
                    <small>Yesterday</small>
                  </div>
                  <span className={styles.txAmt}>−₹14,000</span>
                </div>
                <div className={styles.txRow}>
                  <div className={`${styles.txIcon} ${styles.txIconGreen}`}>💰</div>
                  <div className={styles.txInfo}>
                    <span>Salary Credit</span>
                    <small>May 20</small>
                  </div>
                  <span className={`${styles.txAmt} ${styles.txPositive}`}>+₹62,000</span>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.phoneNotch} />
          <div className={styles.phoneHomeBar} />
        </div>
      </div>

      {/* Feature pills */}
      <section className={styles.features}>
        <div className={styles.featurePill}>
          <span className={styles.featureEmoji}>⚡</span>
          Instant Transfers
        </div>
        <div className={styles.featurePill}>
          <span className={styles.featureEmoji}>🔒</span>
          Bank-Grade Security
        </div>
        <div className={styles.featurePill}>
          <span className={styles.featureEmoji}>📊</span>
          Smart Analytics
        </div>
        <div className={styles.featurePill}>
          <span className={styles.featureEmoji}>🌐</span>
          Global Payments
        </div>
        <div className={styles.featurePill}>
          <span className={styles.featureEmoji}>💳</span>
          Virtual Cards
        </div>
        <div className={styles.featurePill}>
          <span className={styles.featureEmoji}>🤖</span>
          AI Budgeting
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerLogo}>
          <span className={styles.logoMark}>N</span>
          <span className={styles.logoText}>ninepay</span>
        </div>
        <p className={styles.footerCopy}>© 2026 Ninepay Technologies. All rights reserved.</p>
        <div className={styles.footerLinks}>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Support</a>
        </div>
      </footer>
    </main>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.14-2.19 1.28-2.17 3.81.03 3.02 2.65 4.03 2.68 4.04l-.06.27zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
      <path d="M3.18 23.76c.3.17.65.19.97.07l12.12-6.99-2.75-2.77L3.18 23.76zM.54 1.44C.2 1.77 0 2.3 0 3v18c0 .7.2 1.23.54 1.56l.08.08L10.23 13v-.14L.62 1.36l-.08.08zM20.67 10.09l-2.78-1.61-3.12 3.13 3.12 3.12 2.8-1.62c.8-.46.8-1.56-.02-2.02zM4.15.24L16.27 7.2 13.52 9.96 3.18.31A1.14 1.14 0 0 1 4.15.24z"/>
    </svg>
  );
}

function SignalIcon() {
  return (
    <svg width="14" height="12" viewBox="0 0 14 12" fill="currentColor">
      <rect x="0" y="7" width="2.5" height="5" rx="1" opacity="0.4"/>
      <rect x="3.5" y="5" width="2.5" height="7" rx="1" opacity="0.7"/>
      <rect x="7" y="2.5" width="2.5" height="9.5" rx="1"/>
      <rect x="10.5" y="0" width="2.5" height="12" rx="1"/>
    </svg>
  );
}

function WifiIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
      <path d="M8 9.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM8 6a5.5 5.5 0 014.2 1.95l-1.4 1.4A3.5 3.5 0 008 8a3.5 3.5 0 00-2.8 1.35L3.8 7.95A5.5 5.5 0 018 6zm0-4a9.5 9.5 0 017.2 3.3l-1.4 1.4A7.5 7.5 0 008 4a7.5 7.5 0 00-5.8 2.7L.8 5.3A9.5 9.5 0 018 2z"/>
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" fill="currentColor">
      <rect x="0" y="1" width="18" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.2" fill="none"/>
      <rect x="1.5" y="2.5" width="13" height="7" rx="1.5"/>
      <path d="M19.5 4.5v3a1.5 1.5 0 000-3z"/>
    </svg>
  );
}
