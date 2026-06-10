import Contact from '../Contact/Contact';
import styles from './ContactList.module.css';

/**
 * @param {object} props
 * @param {ContactType[]} props.contacts - array of contacts
 * @param {boolean} props.isEdit - flag indicating if a contact is being edited
 * @param {(id: string) => void} props.onDelete - callback function to delete a contact by id
 * @param {(id: string) => void} props.onEdit - callback function to edit a contact by id
 * @returns {JSX.Element} - a ContactList component
 */
function ContactList({ contacts, isEdit, onDelete, onEdit }) {
  if (contacts.length === 0) {
    return <p className={styles.emptyMessage}>No contacts found...</p>;
  }

  return (
    <ul className={styles.contactList}>
      {contacts.map(contact => (
        <li key={contact.id}>
          <Contact
            contact={contact}
            isEdit={isEdit}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        </li>
      ))}
    </ul>
  );
}

export default ContactList;
