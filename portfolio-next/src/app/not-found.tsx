'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="page-404">
      <h1 className="page-404__code">P I P E   B R O K E N</h1>
      <p className="page-404__msg">
        Event dropped at offset 0x7F4A2C1.<br />
        Backpressure exceeded. Consumer lag: ∞
      </p>
      <div className="page-404__actions">
        <button className="page-404__btn" onClick={() => window.history.back()}>
          REPLAY FROM CHECKPOINT
        </button>
        <Link href="/" className="page-404__btn page-404__btn--secondary">
          RETURN TO PIPELINE
        </Link>
      </div>
    </div>
  );
}