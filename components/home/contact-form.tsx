export function ContactForm() {
  return (
    <section className="contact-stack" id="contact">
      <form className="contact-form">
        <h2>Feel free to connect!</h2>

        <label className="field">
          <span>Name</span>
          <input name="name" placeholder="Name" type="text" />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Email</span>
            <input name="email" placeholder="Email" type="email" />
          </label>

          <label className="field">
            <span>Phone Number</span>
            <input name="phone" placeholder="Phone Number" type="tel" />
          </label>
        </div>

        <label className="field">
          <span>Message</span>
          <textarea name="message" placeholder="Message" rows={4} />
        </label>

        <button className="cta-button cta-button--full cta-button--pill" type="submit">
          Send
        </button>
      </form>

      <div className="sms-note">
        <strong>SMS Terms &amp; Privacy</strong>
        <p>
          By opting in, you agree to receive SMS alerts regarding your
          appointment, and care from Link Integrated Healthcare. Message
          frequency varies. Message and data rates may apply. Reply STOP to opt
          out at any time. For questions, please call 805-983-0425. Your mobile
          information will not be shared with third parties.
        </p>
      </div>
    </section>
  );
}
