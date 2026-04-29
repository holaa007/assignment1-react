function Header() {
  return <h1>My Favorite Books</h1>;
}

function Book(props) {
  return <li>{props.title}</li>;
}

function BookList() {
  return (
    <ul>
      <Book title="Rich Dad Poor Dad" />
      <Book title="Far gone" />
      <Book title="The runner" />
    </ul>
  );
}

function ContactCard(props) {
  return (
    <li className="contact-card">
      <h2>{props.name}</h2>
      <dl>
        <dt>Job</dt>
        <dd>{props.job}</dd>
        <dt>Email</dt>
        <dd>{props.email}</dd>
      </dl>
    </li>
  );
}

function App() {
  return (
    <div>
      <Header />
      <BookList />

      <h2>Contacts</h2>
      <ul>
        <ContactCard
          name="olalekan alao"
          job="frontend Developer"
          email="alaoolalekan56@gmail.com"
        />

        <ContactCard
          name="Adeyeye semilore"
          job="graphic designer"
          email="adeyeyesemilore234@gmail.com"
        />
      </ul>
    </div>
  );
}

export default App;