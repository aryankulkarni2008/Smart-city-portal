import React, { useState, useEffect } from 'react';
import { X, Star } from 'lucide-react';
import { ALL_PLACE_NAMES } from '../data/categories';

export default function ReviewModal({ isOpen, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [place, setPlace] = useState(ALL_PLACE_NAMES[0] || '');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !place || !text.trim()) {
      setError('Please fill in your name, select a place, and write your review.');
      return;
    }
    onSubmit({
      id: `rev-${Date.now()}`,
      name: name.trim(),
      place,
      rating,
      text: text.trim(),
      createdAt: new Date().toISOString().split('T')[0],
    });
    setName('');
    setRating(5);
    setText('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-text-heading/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-modal-title"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl border border-line bg-surface-white p-6 shadow-2xl animate-popIn"
      >
        <div className="flex items-center justify-between border-b border-line pb-3">
          <h3 id="review-modal-title" className="text-lg font-bold text-text-heading">
            Share Your Dining Experience
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close review modal"
            className="rounded-lg p-1 text-text-muted hover:bg-surface-soft hover:text-brand-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="rev-name" className="block text-xs font-bold text-text-heading">
              Your Name <span className="text-brand-primary">*</span>
            </label>
            <input
              id="rev-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sneha Joshi"
              className="mt-1.5 w-full rounded-xl border border-line bg-surface-white px-3.5 py-2.5 text-sm text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
            />
          </div>

          <div>
            <label htmlFor="rev-place" className="block text-xs font-bold text-text-heading">
              Restaurant / Hotel <span className="text-brand-primary">*</span>
            </label>
            <select
              id="rev-place"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-surface-white px-3.5 py-2.5 text-sm text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
            >
              {ALL_PLACE_NAMES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-bold text-text-heading">Star Rating</span>
            <div className="mt-1.5 flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="rounded-lg p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= rating
                        ? 'fill-brand-primary text-brand-primary'
                        : 'text-line'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="rev-text" className="block text-xs font-bold text-text-heading">
              Your Review <span className="text-brand-primary">*</span>
            </label>
            <textarea
              id="rev-text"
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Tell citizens about the food, service, or ambiance..."
              className="mt-1.5 w-full rounded-xl border border-line bg-surface-white px-3.5 py-2.5 text-sm text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
            />
          </div>

          {error && <p className="text-xs font-semibold text-brand-primary">{error}</p>}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-line bg-surface-white px-5 py-2.5 text-sm font-semibold text-text-heading hover:border-brand-primary hover:bg-surface-soft"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-brand-primary px-6 py-2.5 text-sm font-bold text-surface-white hover:bg-brand-dark"
          >
            Submit Review
          </button>
        </div>
      </form>
    </div>
  );
}
