export default function Layout(props) {
  const { children } = props;
  return (
    <>
      <header>
        <h1 className="text-gradient">Copacetic</h1>
      </header>
      <main>{children}</main>

      <footer>
        <small>Created by</small>
        <a target="_blank" href="/">
          <i className="fa-brands fa-github"></i>
        </a>
      </footer>
    </>
  );
}
