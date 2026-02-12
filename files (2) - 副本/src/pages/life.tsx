import Layout from '@/components/layout/Layout';

export default function Life() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 px-6 bg-gradient-to-b from-sand to-cream dark:from-charcoal dark:to-slate">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="section-title">Life Beyond Work</h1>
          <p className="section-subtitle mx-auto">
            The things that fill my days with meaning, joy, and curiosity. 
            This is what makes life worth living.
          </p>
        </div>
      </section>

      {/* Things I Love */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title mb-12">Things I Love ❤️</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <LoveCard
              emoji="☕"
              title="Coffee Rituals"
              description="Starting each day with a carefully brewed pour-over. The smell, the process, the first sip—it's meditation in a cup."
            />
            <LoveCard
              emoji="🎵"
              title="Music"
              description="From jazz to indie folk, music is the soundtrack to my life. Currently obsessed with Khruangbin and Norah Jones."
            />
            <LoveCard
              emoji="📸"
              title="Photography"
              description="Capturing quiet moments and fleeting light. My camera helps me see the extraordinary in the ordinary."
            />
            <LoveCard
              emoji="🌿"
              title="Nature Walks"
              description="Weekend hikes and forest bathing. Nature is where I go to think, reset, and remember what matters."
            />
            <LoveCard
              emoji="🍜"
              title="Cooking"
              description="Experimenting with recipes from different cultures. The kitchen is my creative lab."
            />
            <LoveCard
              emoji="✍️"
              title="Journaling"
              description="Daily reflection and gratitude practice. Writing helps me process life and track personal growth."
            />
          </div>
        </div>
      </section>

      {/* Things I Care About */}
      <section className="py-16 px-6 bg-white dark:bg-slate">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title mb-12">Things I Care About 💚</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <CareCard
              title="Mental Health Awareness"
              description="Breaking stigma and normalizing conversations about mental wellness. Everyone deserves support and understanding."
              action="Supporting local mental health organizations"
            />
            <CareCard
              title="Environmental Sustainability"
              description="Living mindfully and reducing my footprint. Small changes compound: zero-waste shopping, plant-based meals, mindful consumption."
              action="Volunteering with local conservation groups"
            />
            <CareCard
              title="Education Access"
              description="Believing that knowledge should be free and accessible to all. Learning transforms lives."
              action="Mentoring students and contributing to open-source education"
            />
            <CareCard
              title="Creative Expression"
              description="Art, music, writing—creative outlets are essential for a meaningful life. Everyone has something to create."
              action="Supporting local artists and creators"
            />
          </div>
        </div>
      </section>

      {/* Things I Do */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title mb-12">Things I Do 🎯</h2>
          
          <div className="space-y-6">
            <ActivityCard
              title="Morning Routine"
              frequency="Daily"
              description="5:30 AM wake up → meditation → coffee → journaling → morning walk. This sets the tone for everything else."
            />
            <ActivityCard
              title="Reading"
              frequency="Daily"
              description="At least 30 minutes before bed. Currently working through my 2026 reading list of 24 books."
            />
            <ActivityCard
              title="Running"
              frequency="3x per week"
              description="5K runs through the park. Not about speed—about clearing my head and staying healthy."
            />
            <ActivityCard
              title="Side Projects"
              frequency="Weekends"
              description="Building small apps, writing, experimenting. Creating things just because they're interesting."
            />
            <ActivityCard
              title="Learning Languages"
              frequency="3x per week"
              description="Currently learning Japanese. 15 minutes daily on Duolingo, plus conversation practice."
            />
            <ActivityCard
              title="Volunteering"
              frequency="Monthly"
              description="Teaching coding to kids at the local community center. Giving back what I've been fortunate to learn."
            />
          </div>
        </div>
      </section>

      {/* Current Obsessions */}
      <section className="py-16 px-6 bg-sand dark:bg-charcoal">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-center mb-12">Current Obsessions</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <ObsessionCard
              title="Sourdough Baking"
              description="Feeding my starter (named Claude 😊), experimenting with hydration levels, and perfecting that crispy crust."
              status="3 months in"
            />
            <ObsessionCard
              title="Film Photography"
              description="Shooting on a vintage Pentax K1000. The anticipation of waiting for developed photos is magical."
              status="Just started"
            />
            <ObsessionCard
              title="Minimalist Living"
              description="Slowly reducing possessions, keeping only what adds value. Less stuff, more space to breathe."
              status="Ongoing journey"
            />
            <ObsessionCard
              title="Jazz History"
              description="Deep diving into the origins of jazz, from New Orleans to bebop. Currently obsessed with Chet Baker."
              status="6 months in"
            />
          </div>
        </div>
      </section>

      {/* Travel Dreams */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-center mb-12">Places I Want to Visit 🌍</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {['Kyoto, Japan', 'Patagonia, Chile', 'Iceland', 'New Zealand', 'Morocco', 'Norway'].map((place) => (
              <div key={place} className="card p-6 text-center">
                <div className="text-3xl mb-3">📍</div>
                <h3 className="font-serif text-xl text-earth dark:text-cream">{place}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

function LoveCard({ emoji, title, description }: {
  emoji: string;
  title: string;
  description: string;
}) {
  return (
    <div className="card p-8 hover:scale-105 transition-transform duration-300">
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="font-serif text-2xl text-earth dark:text-cream mb-3">{title}</h3>
      <p className="text-stone dark:text-ash leading-relaxed">{description}</p>
    </div>
  );
}

function CareCard({ title, description, action }: {
  title: string;
  description: string;
  action: string;
}) {
  return (
    <div className="card p-8">
      <h3 className="font-serif text-2xl text-earth dark:text-cream mb-4">{title}</h3>
      <p className="text-stone dark:text-ash leading-relaxed mb-4">{description}</p>
      <div className="pt-4 border-t border-sand dark:border-slate">
        <p className="text-sm text-terracotta dark:text-sage font-medium">🤝 {action}</p>
      </div>
    </div>
  );
}

function ActivityCard({ title, frequency, description }: {
  title: string;
  frequency: string;
  description: string;
}) {
  return (
    <div className="card p-6 flex flex-col md:flex-row gap-6">
      <div className="md:w-1/4">
        <h3 className="font-serif text-xl text-earth dark:text-cream mb-2">{title}</h3>
        <span className="text-sm px-3 py-1 bg-terracotta text-white rounded-full">
          {frequency}
        </span>
      </div>
      <div className="md:w-3/4">
        <p className="text-stone dark:text-ash leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function ObsessionCard({ title, description, status }: {
  title: string;
  description: string;
  status: string;
}) {
  return (
    <div className="bg-white dark:bg-slate p-6 rounded-lg">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-serif text-xl text-earth dark:text-cream">{title}</h3>
        <span className="text-xs px-3 py-1 bg-sage text-white rounded-full whitespace-nowrap">
          {status}
        </span>
      </div>
      <p className="text-stone dark:text-ash leading-relaxed text-sm">{description}</p>
    </div>
  );
}
