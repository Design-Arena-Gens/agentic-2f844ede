export function Newsletter() {
  return (
    <section className="newsletter glass">
      <div className="newsletter__content">
        <h2>انضم إلى مجتمع سما</h2>
        <p>
          عروض خاصة أسبوعية، تنبيهات عن الإطلاقات الجديدة، ونصائح من خبراء
          الموضة والتقنية مباشرة في بريدك.
        </p>
      </div>
      <form className="newsletter__form">
        <label className="sr-only" htmlFor="email">
          البريد الإلكتروني
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="أدخل بريدك الإلكتروني"
        />
        <button type="submit">اشتراك</button>
      </form>
      <p className="newsletter__note">
        بالاشتراك، أنت توافق على سياسة الخصوصية ويمكنك إلغاء الاشتراك في أي
        وقت.
      </p>
    </section>
  );
}
