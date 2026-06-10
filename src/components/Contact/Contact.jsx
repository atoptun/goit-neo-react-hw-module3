import clsx from 'clsx';
import { MdPerson } from 'react-icons/md';
import { MdLocalPhone } from 'react-icons/md';

import styles from './Contact.module.css';

/**
 * @param {Object} props
 * @param {ContactType} props.contact - contact object
 * @param {boolean} props.isEdit - flag indicating if a contact is being edited
 * @param {(id: string) => void} props.onDelete - callback function to delete a contact by id
 * @param {(id: string) => void} props.onEdit - callback function to edit a contact by id
 * @returns {JSX.Element} - a Contact component
 */
function Contact({ contact: { id, name, number }, isEdit, onDelete, onEdit }) {
  return (
    <div className={styles.contact}>
      <div className={styles.infoWrapper}>
        <div className={styles.infoRow}>
          <MdPerson className={styles.icon} />
          <p className={styles.name}>{name}</p>
        </div>

        <div className={styles.infoRow}>
          <MdLocalPhone className={styles.icon} />
          <p className={styles.number}>{number}</p>
        </div>
      </div>

      <div className={styles.actionsWrapper}>
        <button
          type="button"
          className={styles.button}
          onClick={() => onEdit(id)}
          disabled={isEdit}
        >
          Edit
        </button>

        <button
          type="button"
          className={clsx(styles.button, styles.delete)}
          onClick={() => onDelete(id)}
          disabled={isEdit}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Contact;
