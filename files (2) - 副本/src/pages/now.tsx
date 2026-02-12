import Layout from '@/components/layout/Layout';

export default function Now() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 px-6 bg-gradient-to-b from-sand to-cream dark:from-charcoal dark:to-slate">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="text-sm text-terracotta dark:text-sage mb-4 uppercase tracking-wide">
            Last Updated: February 6, 2026
          </div>
          <h1 className="section-title">What I'm Doing Now</h1>
          <p className="section-subtitle mx-auto">
            A snapshot of my current focus, location, and what's occupying my time and thoughts.
            Inspired by Derek Sivers' <a href="https://nownownow.com/" className="text-terracotta dark:text-sage hover:underline">/now page movement</a>.
          </p>
        </div>
      </section>

      {/* Current Location */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="card p-12 text-center">
            <div className="text-6xl mb-4">📍</div>
            <h2 className="font-serif text-3xl text-earth dark:text-cream mb-2">
              Currently in Tokyo, Japan
            </h2>
            <p className="text-stone dark:text-ash">
              Living and working remotely from the heart of Shibuya
            </p>
          </div>
        </div>
      </section>

      {/* Main Focus */}
      <section className="py-16 px-6 bg-white dark:bg-slate">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title mb-12">Primary Focus</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <FocusCard
              priority="1"
              title="Building My Personal Brand"
              description="Creating this website and developing a consistent content strategy. Sharing what I learn and connecting with like-minded people online."
              goal="Launch site and publish 2 blog posts per month"
            />
            <FocusCard
              priority="2"
              title="Deepening Technical Skills"
              description="Focusing on full-stack development with Next.js, TypeScript, and modern web technologies. Building projects that solve real problems."
              goal="Ship 3 meaningful side projects this quarter"
            />
          </div>
        </div>
      </section>

      {/* Currently Learning */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title mb-12">Currently Learning</h2>
          
          <div className="space-y-4">
            <LearningItem
              subject="Japanese Language"
              progress={35}
              notes="30 minutes daily with Duolingo + weekly conversation practice. Aiming for N4 proficiency by year end."
            />
            <LearningItem
              subject="System Design"
              progress={60}
              notes="Working through 'Designing Data-Intensive Applications'. Applying concepts to my projects."
            />
            <LearningItem
              subject="Photography"
              progress={45}
              notes="Learning manual mode on my film camera. Understanding exposure triangle and composition."
            />
            <LearningItem
              subject="Sourdough Baking"
              progress={70}
              notes="Perfecting my technique. Just nailed a 75% hydration loaf with great oven spring!"
            />
          </div>
        </div>
      </section>

      {/* Current Projects */}
      <section className="py-16 px-6 bg-sand dark:bg-charcoal">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title mb-12">Active Projects</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <ProjectCard
              title="Personal Website"
              status="In Progress"
              description="Building this digital home from scratch. A place to document my journey and share my story."
              tech={['Next.js', 'TypeScript', 'Tailwind']}
            />
            <ProjectCard
              title="Reading Tracker App"
              status="Planning"
              description="A beautiful, minimalist app to track books, take notes, and visualize reading habits."
              tech={['React Native', 'Firebase']}
            />
            <ProjectCard
              title="Weekly Newsletter"
              status="Idea Stage"
              description="Curating interesting finds from the web, books, and personal reflections every Sunday."
              tech={['Substack']}
            />
            <ProjectCard
              title="Open Source Contributions"
              status="Ongoing"
              description="Contributing to projects I use and care about. Currently focusing on documentation improvements."
              tech={['GitHub', 'Various']}
            />
          </div>
        </div>
      </section>

      {/* Currently Reading/Watching/Listening */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title mb-12">Current Consumption</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ConsumptionCard
              category="📚 Reading"
              items={[
                'Thinking, Fast and Slow - Daniel Kahneman',
                'Range - David Epstein',
                'The New Yorker (weekly)'
              ]}
            />
            <ConsumptionCard
              category="🎬 Watching"
              items={[
                'The Bear (Season 3)',
                'Studio Ghibli films (rewatch)',
                'TED Talks on creativity'
              ]}
            />
            <ConsumptionCard
              category="🎵 Listening"
              items={[
                'Khruangbin - A La Sala',
                'Norah Jones - Come Away With Me',
                'Huberman Lab podcast'
              ]}
            />
          </div>
        </div>
      </section>

      {/* Life Updates */}
      <section className="py-16 px-6 bg-white dark:bg-slate">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-8">Recent Life Updates</h2>
          
          <div className="space-y-6">
            <UpdateItem
              date="Feb 2026"
              update="Launched this website! Excited to have a proper digital home."
            />
            <UpdateItem
              date="Jan 2026"
              update="Started a morning meditation practice. 15 minutes daily is changing how I approach the day."
            />
            <UpdateItem
              date="Dec 2025"
              update="Took a solo trip to Kyoto. Three days of temples, gardens, and quiet reflection."
            />
            <UpdateItem
              date="Nov 2025"
              update="Hit my annual reading goal of 24 books! Already planning next year's list."
            />
          </div>
        </div>
      </section>

      {/* Closing Note */}
      <section className="py-16 px-6 bg-sand dark:bg-charcoal">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xl font-serif text-earth dark:text-cream leading-relaxed mb-6">
            Life is what happens while you're making other plans. 
            This page is a gentle reminder to stay present and intentional 
            about how I spend my time.
          </p>
          <p className="text-stone dark:text-ash">
            Last updated manually — I try to refresh this monthly or when something significant changes.
          </p>
        </div>
      </section>
    </Layout>
  );
}

function FocusCard({ priority, title, description, goal }: {
  priority: string;
  title: string;
  description: string;
  goal: string;
}) {
  return (
    <div className="card p-8">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-terracotta text-cream flex items-center justify-center font-serif text-xl flex-shrink-0">
          {priority}
        </div>
        <div>
          <h3 className="font-serif text-2xl text-earth dark:text-cream mb-3">{title}</h3>
          <p className="text-stone dark:text-ash leading-relaxed mb-4">{description}</p>
          <div className="pt-4 border-t border-sand dark:border-slate">
            <p className="text-sm text-terracotta dark:text-sage">🎯 {goal}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LearningItem({ subject, progress, notes }: {
  subject: string;
  progress: number;
  notes: string;
}) {
  return (
    <div className="card p-6">
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-3">
        <h3 className="font-serif text-xl text-earth dark:text-cream flex-grow">{subject}</h3>
        <div className="text-sm text-terracotta dark:text-sage font-medium">{progress}% complete</div>
      </div>
      <div className="bg-sand dark:bg-slate rounded-full h-2 mb-4 overflow-hidden">
        <div 
          className="bg-terracotta dark:bg-sage h-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-sm text-stone dark:text-ash">{notes}</p>
    </div>
  );
}

function ProjectCard({ title, status, description, tech }: {
  title: string;
  status: string;
  description: string;
  tech: string[];
}) {
  return (
    <div className="bg-white dark:bg-slate p-6 rounded-lg">
      <div className="flex items-start justify-between mb-4">
        <h3 className="font-serif text-xl text-earth dark:text-cream">{title}</h3>
        <span className="text-xs px-3 py-1 bg-sage text-white rounded-full whitespace-nowrap">
          {status}
        </span>
      </div>
      <p className="text-stone dark:text-ash leading-relaxed mb-4">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tech.map((t) => (
          <span key={t} className="text-xs px-2 py-1 bg-sand dark:bg-charcoal text-earth dark:text-cream rounded">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function ConsumptionCard({ category, items }: {
  category: string;
  items: string[];
}) {
  return (
    <div className="card p-6">
      <h3 className="font-serif text-xl text-earth dark:text-cream mb-4">{category}</h3>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="text-stone dark:text-ash text-sm leading-relaxed pl-4 border-l-2 border-terracotta dark:border-sage">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function UpdateItem({ date, update }: {
  date: string;
  update: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="text-sm text-terracotta dark:text-sage font-medium w-24 flex-shrink-0">
        {date}
      </div>
      <p className="text-stone dark:text-ash leading-relaxed">{update}</p>
    </div>
  );
}
