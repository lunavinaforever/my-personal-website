import { ReactNode } from 'react';
import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-cream dark:bg-charcoal transition-colors duration-300">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/80 dark:bg-charcoal/80 backdrop-blur-md border-b border-sand dark:border-slate">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl text-earth dark:text-cream hover:text-terracotta dark:hover:text-sage transition-colors">
            Cecilia of Attica
          </Link>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-6">
              <Link href="/cece" className="nav-link">Cece</Link>
              <Link href="/luna" className="nav-link">Luna</Link>
              <Link href="/baeryen" className="nav-link">Baeryen</Link>
              <Link href="/otis" className="nav-link">Otis</Link>
              <Link href="/yoyo" className="nav-link">Yoyo</Link>
              <Link href="/ray" className="nav-link">Ray</Link>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {children}
      </main>

      <footer className="mt-32 border-t border-sand dark:border-slate">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-serif text-lg mb-4 text-earth dark:text-cream">Connect</h3>
              <div className="flex flex-col gap-2">
                <a href="#" className="text-stone dark:text-ash hover:text-terracotta dark:hover:text-sage transition-colors">Email</a>
                <a href="#" className="text-stone dark:text-ash hover:text-terracotta dark:hover:text-sage transition-colors">GitHub</a>
                <a href="#" className="text-stone dark:text-ash hover:text-terracotta dark:hover:text-sage transition-colors">LinkedIn</a>
              </div>
            </div>
            <div>
              <h3 className="font-serif text-lg mb-4 text-earth dark:text-cream">Explore</h3>
              <div className="flex flex-col gap-2">
                <Link href="/blog" className="text-stone dark:text-ash hover:text-terracotta dark:hover:text-sage transition-colors">Writing</Link>
                <Link href="/library" className="text-stone dark:text-ash hover:text-terracotta dark:hover:text-sage transition-colors">Reading</Link>
                <Link href="/photos" className="text-stone dark:text-ash hover:text-terracotta dark:hover:text-sage transition-colors">Photos</Link>
              </div>
            </div>
            <div>
              <p className="text-stone dark:text-ash text-sm leading-relaxed">
                A digital home for thoughts, stories, and the things that matter. 
                Updated whenever life feels worth documenting.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-sand dark:border-slate text-center text-sm text-stone dark:text-ash">
            © {new Date().getFullYear()} · Built with care
          </div>
        </div>
      </footer>
    </div>
  );
}
