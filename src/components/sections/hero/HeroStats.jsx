import { hero } from '../../../data/profile';
import { CountUp } from '../../common/CountUp';
export function HeroStats() {
  return (
    <dl aria-label="Professional impact" className="impact-strip">
      {hero.stats.map(({ value, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <CountUp value={value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
