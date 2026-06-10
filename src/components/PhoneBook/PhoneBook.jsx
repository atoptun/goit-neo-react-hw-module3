import { useState } from 'react';
import ContactForm from '../ContactForm/ContactForm';
import ContactList from '../ContactList/ContactList';
import Heading from '../Heading/Heading';
import SearchBox from '../SearchBox/SearchBox';
import style from './PhoneBook.module.css';
import useLocalStorage from '../../hooks/useLocalStorage';

// Test data to populate the phone book on first load
const testContactList = [
  { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
  { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
  { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
  { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
];

function PhoneBook() {
  const [contacts, setContacts] = useLocalStorage('contacts', testContactList);
  const [searchFilter, setSearchFilter] = useState('');
  const [contactToEdit, setContactToEdit] = useState(null);

  const handleSave = contact => {
    if (contactToEdit) {
      setContacts(prev =>
        prev.map(item => (item.id === contact.id ? contact : item)),
      );
      setContactToEdit(null);
    } else {
      setContacts(prev => [...prev, contact]);
    }
  };

  const handleEdit = id => {
    const contact = contacts.find(item => item.id === id);
    setContactToEdit(contact);
  };

  const handleCancelEdit = () => {
    setContactToEdit(null);
  };

  const handleDelete = id => {
    setContacts(contacts.filter(contact => contact.id !== id));
    if (contactToEdit?.id === id) {
      setContactToEdit(null);
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchFilter.toLowerCase()),
  );

  return (
    <div className={style.phoneBook}>
      <Heading bottom={20}>Phonebook</Heading>
      <ContactForm
        contactToEdit={contactToEdit}
        onSave={handleSave}
        onCancel={handleCancelEdit}
      />
      <SearchBox value={searchFilter} onChange={setSearchFilter} />
      <ContactList
        contacts={filteredContacts}
        isEdit={contactToEdit !== null}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}
export default PhoneBook;
