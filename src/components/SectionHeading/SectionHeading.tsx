import { Fragment } from 'react';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  id: string;
  lines: readonly string[];
}

/* Large serif heading with an orange full stop: "About / Me." "Selected / Work." etc. */
function SectionHeading({ id, lines }: SectionHeadingProps) {
  return (
    <h2 id={id} className={styles.heading}>
      {lines.map((line, index) => (
        <Fragment key={line}>
          {index > 0 && ' '}
          <span className={styles.line}>
            {line}
            {index === lines.length - 1 && (
              <span className={styles.dot} aria-hidden="true">
                .
              </span>
            )}
          </span>
        </Fragment>
      ))}
    </h2>
  );
}

export default SectionHeading;