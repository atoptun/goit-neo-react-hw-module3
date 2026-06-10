import { useId } from 'react';
import styles from './SearchBox.module.css';

/**
 * @param {Object} props
 * @param {string} props.value - current search query
 * @param {(value: string) => void} props.onChange - callback function to update the search query
 * @returns {JSX.Element} - a SearchBox component
 */
function SearchBox({ value, onChange }) {
  const searchId = useId();
  return (
    <div className={styles.searchBox}>
      <label htmlFor={searchId}>Find contacts by name</label>
      <input
        type="text"
        placeholder="Search contacts..."
        className={styles.searchField}
        id={searchId}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}
export default SearchBox;
