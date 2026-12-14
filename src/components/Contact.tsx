import Icon from './Icon';
import { contactInfo } from '../data/portfolio-data';

function Contact(): React.JSX.Element {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id='contact' className='section site-container contact-layout'>
      <div>
        <p className='eyebrow'>03 / Enquiries</p>
        <h2 className='section-title'>Get in touch</h2>
        <p className='body-copy'>{contactInfo.availability} · {contactInfo.location}</p>
        <a className='text-link contact-email' href={`mailto:${contactInfo.email}`}>{contactInfo.email} <Icon angle={-45} /></a>
      </div>
      <form className='contact-form' onSubmit={handleSubmit}>
        <label>Name <input name='name' autoComplete='name' required /></label>
        <label>Email <input name='email' type='email' autoComplete='email' required /></label>
        <label>Message <textarea name='message' rows={4} required /></label>
        <button className='primary' type='submit'>Open email draft <Icon angle={-45} /></button>
      </form>
    </section>
  );
}

export default Contact;
