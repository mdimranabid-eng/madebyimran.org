import type { ScreenName } from "@/content/mobile";

function FinanceScreen() {
  return (
    <div className="mx-scr mx-scr--finance">
      <div className="mx-scr__top">
        <span>Overview</span>
        <span className="mx-scr__pill">Live</span>
      </div>
      <div className="mx-fcard">
        <small>Available balance</small>
        <strong>SAR 24,580</strong>
        <div className="mx-fcard__bars" aria-hidden="true">
          <span style={{ "--h": "42%", "--d": "0s" } as React.CSSProperties} />
          <span style={{ "--h": "68%", "--d": ".1s" } as React.CSSProperties} />
          <span style={{ "--h": "52%", "--d": ".2s" } as React.CSSProperties} />
          <span style={{ "--h": "88%", "--d": ".3s" } as React.CSSProperties} />
          <span style={{ "--h": "64%", "--d": ".4s" } as React.CSSProperties} />
          <span style={{ "--h": "96%", "--d": ".5s" } as React.CSSProperties} />
        </div>
      </div>
      <div className="mx-flist">
        <div className="mx-frow">
          <i className="mx-frow__dot is-v" />
          <div>
            <b>Studio payout</b>
            <small>Today · 09:38</small>
          </div>
          <span>+4,200</span>
        </div>
        <div className="mx-frow">
          <i className="mx-frow__dot is-c" />
          <div>
            <b>Cloud storage</b>
            <small>Yesterday</small>
          </div>
          <span>−180</span>
        </div>
        <div className="mx-frow">
          <i className="mx-frow__dot is-p" />
          <div>
            <b>Design tools</b>
            <small>Mon</small>
          </div>
          <span>−95</span>
        </div>
      </div>
      <div className="mx-ftoast">
        <i />
        <span>Payment received · SAR 4,200</span>
      </div>
    </div>
  );
}

function CommerceScreen() {
  return (
    <div className="mx-scr mx-scr--commerce">
      <div className="mx-csearch">
        <span />
        <small>Search collection</small>
      </div>
      <div className="mx-cchips">
        <span className="is-on">Featured</span>
        <span>Audio</span>
        <span>Wearables</span>
      </div>
      <div className="mx-cgrid">
        <div className="mx-citem">
          <div className="mx-citem__art is-a" />
          <b>Studio Ear</b>
          <small>SAR 790</small>
        </div>
        <div className="mx-citem">
          <div className="mx-citem__art is-b" />
          <b>Arc Watch</b>
          <small>SAR 1,240</small>
        </div>
        <div className="mx-citem">
          <div className="mx-citem__art is-c" />
          <b>Lens Pack</b>
          <small>SAR 540</small>
        </div>
        <div className="mx-citem">
          <div className="mx-citem__art is-d" />
          <b>Desk Dock</b>
          <small>SAR 320</small>
        </div>
      </div>
      <div className="mx-ccta">
        <span>Add to bag</span>
        <i className="mx-ccta__badge">2</i>
      </div>
    </div>
  );
}

function HealthScreen() {
  return (
    <div className="mx-scr mx-scr--health">
      <div className="mx-scr__top">
        <span>Today</span>
        <span className="mx-scr__pill">Sync</span>
      </div>
      <div className="mx-hrings">
        <svg viewBox="0 0 120 120" width="120" height="120">
          <circle cx="60" cy="60" r="50" className="mx-ring-bg" />
          <circle cx="60" cy="60" r="50" className="mx-ring mx-ring--1" />
          <circle cx="60" cy="60" r="38" className="mx-ring-bg" />
          <circle cx="60" cy="60" r="38" className="mx-ring mx-ring--2" />
          <circle cx="60" cy="60" r="26" className="mx-ring-bg" />
          <circle cx="60" cy="60" r="26" className="mx-ring mx-ring--3" />
        </svg>
        <div className="mx-hrings__val">
          <strong>8,420</strong>
          <small>steps</small>
        </div>
      </div>
      <div className="mx-hspark">
        <div className="mx-hspark__head">
          <small>Heart rate</small>
          <b>68 bpm</b>
        </div>
        <svg viewBox="0 0 200 44" width="200" height="44" preserveAspectRatio="none">
          <path
            d="M0 28 L25 26 L42 14 L56 34 L72 22 L95 24 L112 10 L128 32 L148 20 L172 22 L200 16"
            fill="none"
            stroke="url(#mx-hg)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mx-hspark__line"
          />
          <defs>
            <linearGradient id="mx-hg" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7c5cff" />
              <stop offset="100%" stopColor="#38e1ff" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function BookingScreen() {
  return (
    <div className="mx-scr mx-scr--booking">
      <div className="mx-scr__top">
        <span>Schedule</span>
        <span className="mx-scr__pill">Dec</span>
      </div>
      <div className="mx-bdays">
        <span>M<i>12</i></span>
        <span className="is-on">T<i>13</i></span>
        <span>W<i>14</i></span>
        <span>T<i>15</i></span>
        <span>F<i>16</i></span>
      </div>
      <div className="mx-bslots">
        <span>09:30</span>
        <span className="is-on">11:00</span>
        <span>14:30</span>
        <span>16:00</span>
      </div>
      <div className="mx-bconfirm">
        <div className="mx-bconfirm__check">
          <svg viewBox="0 0 20 20" width="16" height="16">
            <path d="M4 10.5 8 14.5 16 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <b>Session confirmed</b>
          <small>Tue 13 Dec · 11:00 AM</small>
        </div>
      </div>
    </div>
  );
}

const screens: Record<ScreenName, () => React.ReactNode> = {
  finance: FinanceScreen,
  commerce: CommerceScreen,
  health: HealthScreen,
  booking: BookingScreen,
};

export function Phone({
  os = "ios",
  screen = "finance",
  className = "",
}: {
  os?: "ios" | "android";
  screen?: ScreenName;
  className?: string;
}) {
  const Screen = screens[screen];
  return (
    <div className={`mx-phone mx-phone--${os} ${className}`} aria-hidden="true">
      <div className="mx-phone__frame">
        <div className="mx-phone__screen">
          <div className="mx-phone__status">
            <span>9:41</span>
            {os === "ios" ? <span className="mx-phone__island" /> : <span className="mx-phone__punch" />}
            <span className="mx-phone__icons">
              <i />
              <i />
            </span>
          </div>
          <Screen />
          <div className="mx-phone__home" />
        </div>
      </div>
    </div>
  );
}

export function ScreenSwitcher({ active }: { active: ScreenName }) {
  return (
    <div className="mx-phone mx-phone--ios" aria-hidden="true">
      <div className="mx-phone__frame">
        <div className="mx-phone__screen">
          <div className="mx-phone__status">
            <span>9:41</span>
            <span className="mx-phone__island" />
            <span className="mx-phone__icons">
              <i />
              <i />
            </span>
          </div>
          <div className="mx-switcher">
            {(Object.keys(screens) as ScreenName[]).map((key) => {
              const Comp = screens[key];
              return (
                <div key={key} className={`mx-switcher__pane ${active === key ? "is-active" : ""}`}>
                  <Comp />
                </div>
              );
            })}
          </div>
          <div className="mx-phone__home" />
        </div>
      </div>
    </div>
  );
}
