import { ErrorMessage, Field, Form, Formik } from 'formik';
import { nanoid } from 'nanoid';
import * as Yup from 'yup';

import styles from './ContactForm.module.css';
import { useId } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';

const ContactSchema = Yup.object().shape({
  id: Yup.string(),
  name: Yup.string()
    .min(3, 'Too Short!')
    .max(50, 'Too Long!')
    .required('Required'),
  number: Yup.string()
    .matches(/^\d{3}-\d{2}-\d{2}$/, 'Format must be 000-00-00')
    .required('Required'),
});

/**
 * @param {Object} props
 * @param {ContactType | null} props.contactToEdit - contact object to edit, or null if creating a new contact
 * @param {(contact: ContactType) => void} props.onSave - callback function to save a contact
 * @param {() => void} props.onCancel - callback function to cancel editing
 * @returns {JSX.Element} - a ContactForm component
 */
function ContactForm({ contactToEdit = null, onSave, onCancel }) {
  const formId = useId();
  const formRef = useRef(null);
  const nameInputRef = useRef(null);

  const initValues = {
    id: contactToEdit?.id || '',
    name: contactToEdit?.name || '',
    number: contactToEdit?.number || '',
  };

  useEffect(() => {
    if (contactToEdit) {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });

      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 300);
    }
  }, [contactToEdit]);

  const handleSubmit = (values, actions) => {
    const contactData = { ...values };
    contactData.id = contactData.id || nanoid();
    onSave(contactData);
    actions.resetForm();

    setTimeout(() => {
      nameInputRef.current?.focus();
      actions.setTouched({}, false);
    }, 0);
  };

  return (
    <Formik
      initialValues={initValues}
      onSubmit={handleSubmit}
      validationSchema={ContactSchema}
      enableReinitialize={true}
    >
      {({ handleReset }) => (
        <Form className={styles.contactForm} ref={formRef}>
          <Field name="id" hidden />
          <div className={styles.fieldGroup}>
            <label htmlFor={`${formId}_name`}>Name</label>
            <Field
              name="name"
              type="text"
              innerRef={nameInputRef}
              id={`${formId}_name`}
              className={styles.field}
              placeholder="Name"
            />
            <ErrorMessage
              name="name"
              component="div"
              className={styles.error}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor={`${formId}_number`}>Number</label>
            <Field
              name="number"
              type="text"
              id={`${formId}_number`}
              className={styles.field}
              placeholder="123-45-67"
            />
            <ErrorMessage
              name="number"
              component="div"
              className={styles.error}
            />
          </div>
          <div className={styles.actions}>
            <button type="submit" className={styles.button}>
              {contactToEdit ? 'Save contact' : 'Add contact'}
            </button>
            {contactToEdit && (
              <button
                type="button"
                onClick={() => {
                  handleReset();
                  onCancel();
                }}
                className={styles.button}
              >
                Cancel
              </button>
            )}
          </div>
        </Form>
      )}
    </Formik>
  );
}

export default ContactForm;
