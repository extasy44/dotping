function Footer(): React.JSX.Element {
  return (
    <footer className='site-footer'>
      <div className='site-container footer-inner'>
        <p>© {new Date().getFullYear()} Jiyun Bang</p>
        <a href='#main'>Back to top <span aria-hidden='true'>↑</span></a>
      </div>
    </footer>
  );
}

export default Footer;
