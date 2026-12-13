import { EVENT, LOGO } from '../config.js';
import { Bow, Heart, HeartDivider, InkBorder, LogoMark, PressedFlower, Sprig, Swash, Washi, tornClip } from './Decor.jsx';

export default function InviteCard() {
  return (
    <article className="invite-wrap" aria-labelledby="invite-title">
      <div className="invite__backing paper-blush" style={{ clipPath: tornClip(5, { depth: 1.2, step: 2 }) }} aria-hidden="true" />
      <div className="invite__backing invite__backing--2 paper-ivory-2" style={{ clipPath: tornClip(17, { depth: 1, step: 2.5 }) }} aria-hidden="true" />
      <PressedFlower size={58} className="invite__tucked" />
      <div className="invite scallop paper-cream">
        <InkBorder inset={16} />
        <div className="invite__inner">
          <header className="invite__head">
            {LOGO.logoSrc ? (
              <img className="invite__logo" src={LOGO.logoSrc} alt={LOGO.alt} />
            ) : (
              <span className="invite__logo-mark" role="img" aria-label={LOGO.alt}>
                <LogoMark size={20} />
              </span>
            )}
            <p className="invite__society">{EVENT.society}</p>
            <p className="invite__chapter">{EVENT.chapter}</p>
          </header>

          <Sprig width={64} className="invite__sprig" />

          <h1 className="invite__title" id="invite-title">
            <span className="invite__title-script">A Farewell</span>
            <span className="invite__title-serif">
              <em>to</em> Remember
            </span>
          </h1>
          <Swash className="invite__swash" width={150} />

          <p className="invite__tagline">{EVENT.tagline}</p>

          <p className="invite__invited">
            <span className="rule" aria-hidden="true" />
            {EVENT.invited}
            <span className="rule" aria-hidden="true" />
          </p>

          <dl className="invite__details">
            <div>
              <dt className="sr-only">Date</dt>
              <dd className="invite__date">{EVENT.dateLabel}</dd>
            </div>
            <div className="invite__details-row">
              <dt className="sr-only">Time</dt>
              <dd>{EVENT.timeLabel}</dd>
              <Heart size={8} className="invite__dot" />
              <dt className="sr-only">Venue</dt>
              <dd>{EVENT.venue}</dd>
            </div>
          </dl>

          <p className="invite__phrase hand">{EVENT.phrase}</p>

          <HeartDivider className="invite__divider" width={130} />

          <footer className="invite__sign">
            <p className="invite__sign-line">{EVENT.signoffLine}</p>
            <p className="invite__sign-name">{EVENT.signoffName}</p>
            <p className="invite__sign-year">{EVENT.signoffYear}</p>
          </footer>
        </div>
      </div>
      <Bow className="invite__bow ribbon-sway" width={96} />
      <Washi variant="sage" className="invite__tape" />
    </article>
  );
}
