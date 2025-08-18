import styles from './Knob.module.css';

type Knob = {
  ariaLabel: string | undefined;
  selected: boolean;
  onClick: () => void
}

const Knob = ({ ariaLabel, selected, onClick }: Knob) => {
  return (
    <button
      id=':rgi:'
      className={`${styles.track} ${selected && styles.track_on}`}
      aria-label={ariaLabel}
      role='switch'
      type='button'
      aria-checked='false'
      onClick={onClick}
    >
      <div className={`${styles.knob} ${selected && styles.knob_on}`}></div>
    </button>
  );
};

export default Knob;