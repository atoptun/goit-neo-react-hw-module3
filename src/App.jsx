import Section from './components/Section/Section';
import Container from './components/Container/Container';
import PhoneBook from './components/PhoneBook/PhoneBook';

export default function App() {
  return (
    <>
      <Section>
        <Container>
          <PhoneBook />
        </Container>
      </Section>
    </>
  );
}
