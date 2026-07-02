import './Marquee.css';

export default function Marquee({ items = [], reverse = false, speed = 30, separator = true }) {
  return (
    <div 
      className={`marquee ${reverse ? 'marquee--reverse' : ''}`}
      style={{ '--duration': `${speed}s` }}
    >
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__content" key={copy}>
            {items.map((item, i) => (
              <span key={`${copy}-${i}`}>
                <span className="marquee__item">{item}</span>
                {separator && <span className="marquee__separator" />}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
