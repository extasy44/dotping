function Hero(): React.JSX.Element {
  return (
    <section id='hero' className='site-container hero'>
      <div>
        <p className='eyebrow'>Jiyun Bang · Senior Designer</p>
        <h1>Brand &amp; <em>digital</em> design.</h1>
      </div>
      <div className='hero-intro'>
        <p>Based in Melbourne, I design brand identities, digital experiences and print for organisations across industries.</p>
        <a className='text-link' href='#projects'>View selected work <span aria-hidden='true'>↓</span></a>
      </div>
    </section>
  );
}

export default Hero;
