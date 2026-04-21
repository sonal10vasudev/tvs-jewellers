export default function TestimonialCard({ name, text, source, rating }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-quote">"</div>
      <div className="testimonial-stars">{'★'.repeat(rating || 5)}</div>
      <p>{text}</p>
      <div className="testimonial-author">
        <div className="testimonial-avatar">{name.charAt(0)}</div>
        <div>
          <div className="testimonial-name">{name}</div>
          <div className="testimonial-source">{source || 'Google Review'}</div>
        </div>
      </div>
    </div>
  );
}
