import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import booksData from '@/data/books.json';

export default function Library() {
  const [filter, setFilter] = useState<'all' | 'reading' | 'finished'>('all');
  
  const filteredBooks = booksData.filter(book => {
    if (filter === 'all') return true;
    return book.status === filter;
  });

  const stats = {
    total: booksData.length,
    finished: booksData.filter(b => b.status === 'finished').length,
    reading: booksData.filter(b => b.status === 'reading').length,
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 px-6 bg-gradient-to-b from-sand to-cream dark:from-charcoal dark:to-slate">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="section-title">My Library</h1>
          <p className="section-subtitle mx-auto">
            Books that changed how I think, feel, and see the world. 
            A curated collection of ideas that matter.
          </p>
        </div>
      </section>

      {/* Reading Stats */}
      <section className="py-16 px-6 bg-white dark:bg-slate">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <StatCard number={stats.total} label="Books Tracked" />
            <StatCard number={stats.finished} label="Books Finished" />
            <StatCard number={stats.reading} label="Currently Reading" />
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 px-6">
        <div className="max-w-6xl mx-auto flex justify-center gap-4">
          <FilterButton
            active={filter === 'all'}
            onClick={() => setFilter('all')}
            label="All Books"
          />
          <FilterButton
            active={filter === 'reading'}
            onClick={() => setFilter('reading')}
            label="Currently Reading"
          />
          <FilterButton
            active={filter === 'finished'}
            onClick={() => setFilter('finished')}
            label="Finished"
          />
        </div>
      </section>

      {/* Book Grid */}
      <section className="py-8 px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Favorite Quotes */}
      <section className="py-16 px-6 bg-sand dark:bg-charcoal">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-center mb-12">Passages That Stuck With Me</h2>
          
          <div className="space-y-8">
            <QuoteCard
              quote="The purpose of life is not to be happy. It is to be useful, to be honorable, to be compassionate, to have it make some difference that you have lived and lived well."
              author="Ralph Waldo Emerson"
              book="Essays"
            />
            <QuoteCard
              quote="We are what we repeatedly do. Excellence, then, is not an act, but a habit."
              author="Aristotle"
              book="Nicomachean Ethics"
            />
            <QuoteCard
              quote="The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle."
              author="Steve Jobs"
              book="Stanford Commencement Speech"
            />
          </div>
        </div>
      </section>

      {/* Reading Goals */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-title mb-8">2026 Reading Goal</h2>
          <div className="mb-8">
            <div className="text-6xl font-serif text-terracotta dark:text-sage mb-4">
              {stats.finished} / 24
            </div>
            <p className="text-xl text-stone dark:text-ash">
              Books read this year
            </p>
          </div>
          <div className="bg-sand dark:bg-slate rounded-full h-4 overflow-hidden">
            <div 
              className="bg-terracotta dark:bg-sage h-full transition-all duration-500"
              style={{ width: `${(stats.finished / 24) * 100}%` }}
            ></div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function StatCard({ number, label }: { number: number; label: string }) {
  return (
    <div className="animate-scale-in">
      <div className="text-5xl font-serif text-terracotta dark:text-sage mb-2">
        {number}
      </div>
      <div className="text-stone dark:text-ash uppercase tracking-wide text-sm">
        {label}
      </div>
    </div>
  );
}

function FilterButton({ active, onClick, label }: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-full transition-all duration-200 ${
        active
          ? 'bg-terracotta text-cream'
          : 'bg-sand dark:bg-slate text-stone dark:text-ash hover:bg-earth hover:text-cream dark:hover:bg-cream dark:hover:text-earth'
      }`}
    >
      {label}
    </button>
  );
}

function BookCard({ book }: { book: any }) {
  return (
    <div className="card group cursor-pointer">
      <div className="aspect-[2/3] bg-gradient-to-br from-sand to-terracotta dark:from-slate dark:to-sage flex items-center justify-center p-8">
        <div className="text-center">
          <div className="text-4xl mb-4">📖</div>
          <div className="text-white font-serif text-lg">{book.title}</div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-serif text-xl text-earth dark:text-cream mb-2 group-hover:text-terracotta dark:group-hover:text-sage transition-colors">
          {book.title}
        </h3>
        <p className="text-stone dark:text-ash text-sm mb-3">{book.author}</p>
        {book.rating && (
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < book.rating ? 'text-terracotta' : 'text-sand dark:text-slate'}>
                ★
              </span>
            ))}
          </div>
        )}
        {book.notes && (
          <p className="text-sm text-stone dark:text-ash leading-relaxed italic">
            "{book.notes}"
          </p>
        )}
        <div className="mt-4">
          <span className={`text-xs px-3 py-1 rounded-full ${
            book.status === 'finished'
              ? 'bg-sage text-white'
              : 'bg-terracotta text-white'
          }`}>
            {book.status === 'finished' ? 'Finished' : 'Reading'}
          </span>
        </div>
      </div>
    </div>
  );
}

function QuoteCard({ quote, author, book }: {
  quote: string;
  author: string;
  book: string;
}) {
  return (
    <div className="bg-white dark:bg-slate p-8 rounded-lg">
      <p className="text-xl font-serif text-earth dark:text-cream leading-relaxed mb-4 italic">
        "{quote}"
      </p>
      <div className="text-stone dark:text-ash">
        <span className="font-medium">— {author}</span>
        <span className="text-sm">, {book}</span>
      </div>
    </div>
  );
}
