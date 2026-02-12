import Layout from '@/components/layout/Layout';

export default function Roots() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 px-6 bg-gradient-to-b from-sand to-cream dark:from-charcoal dark:to-slate">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="section-title">Where I Come From</h1>
          <p className="section-subtitle mx-auto">
            Every person is shaped by their origins—the places, people, and moments 
            that form the foundation of who we become.
          </p>
        </div>
      </section>

      {/* Origins Story */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="prose-custom">
            <h2 className="text-3xl font-serif mb-6">The Beginning</h2>
            <p>
              I was born in [Your Hometown], a place that taught me [key lesson]. 
              Growing up, I was surrounded by [describe environment—nature, city, community].
            </p>
            <p>
              My childhood was filled with [memories, activities]. I spent hours [hobby or activity], 
              which later shaped my love for [connection to present]. The neighborhood where I grew up 
              was [description], and it instilled in me a deep appreciation for [value].
            </p>
            <p>
              My family played a crucial role in shaping who I am. [Share a bit about family background, 
              values they taught you, or significant family traditions]. These early experiences 
              taught me [life lessons].
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-6 bg-white dark:bg-slate">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title text-center mb-16">Life Timeline</h2>
          
          <div className="space-y-12">
            <TimelineItem
              year="1995"
              title="The Beginning"
              description="Born in [City], began a journey that would take me across [number] countries and countless experiences."
              side="left"
            />
            <TimelineItem
              year="2008"
              title="First Spark"
              description="Discovered my passion for [interest/hobby]. This moment changed everything and set me on the path I'm still walking today."
              side="right"
            />
            <TimelineItem
              year="2013"
              title="New Horizons"
              description="Moved to [City] for [reason]. Learned to navigate a new culture, made lifelong friends, and grew in ways I never imagined."
              side="left"
            />
            <TimelineItem
              year="2017"
              title="Finding Purpose"
              description="Started working in [field/industry]. Finally found work that felt meaningful and aligned with my values."
              side="right"
            />
            <TimelineItem
              year="2020"
              title="Transformation"
              description="The world changed, and so did I. Used this time to reflect, learn new skills, and reimagine what matters most."
              side="left"
            />
            <TimelineItem
              year="2024"
              title="Present Day"
              description="Living in [Current City], working on [current focus], and continuously learning. The journey continues."
              side="right"
            />
          </div>
        </div>
      </section>

      {/* Values & Influences */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-center mb-12">What Shaped Me</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ValueCard
              title="Community"
              description="Growing up in a close-knit neighborhood taught me the power of connection and mutual support."
              icon="🤝"
            />
            <ValueCard
              title="Curiosity"
              description="My parents encouraged questions over answers, sparking a lifelong love of learning and exploration."
              icon="🔍"
            />
            <ValueCard
              title="Resilience"
              description="Early challenges taught me that setbacks are just setups for comebacks. Keep moving forward."
              icon="💪"
            />
          </div>
        </div>
      </section>

      {/* Cultural Heritage */}
      <section className="py-16 px-6 bg-sand dark:bg-charcoal">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-center mb-8">Cultural Roots</h2>
          <div className="prose-custom">
            <p className="text-center text-xl">
              My heritage is [describe your cultural background]. This background has given me 
              [perspectives, traditions, or values]. I carry these traditions with pride and 
              incorporate them into my daily life through [specific examples].
            </p>
          </div>
        </div>
      </section>

      {/* Places That Matter */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-center mb-12">Places That Shaped Me</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <PlaceCard
              place="[Hometown]"
              description="Where it all began. The streets I learned to ride a bike, the parks where I played, the coffee shop where I had my first real conversation about life."
              memory="Every summer evening, the whole neighborhood would gather for [tradition/activity]."
            />
            <PlaceCard
              place="[Significant City]"
              description="The place that taught me independence. Living here for [timeframe] transformed how I see the world and my place in it."
              memory="I'll never forget [specific memorable experience or moment]."
            />
            <PlaceCard
              place="[Another Meaningful Place]"
              description="A place of discovery and growth. Here I learned [important lesson] and met people who changed my perspective."
              memory="The moment I [specific experience] is etched in my memory forever."
            />
            <PlaceCard
              place="[Current Home]"
              description="Where I am now. This place represents [what it means to you] and continues to shape who I'm becoming."
              memory="What I love most is [current favorite thing about this place]."
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}

function TimelineItem({ year, title, description, side }: {
  year: string;
  title: string;
  description: string;
  side: 'left' | 'right';
}) {
  return (
    <div className={`flex items-center ${side === 'right' ? 'flex-row-reverse' : ''}`}>
      <div className={`w-5/12 ${side === 'right' ? 'text-left pl-8' : 'text-right pr-8'}`}>
        <div className="animate-slide-up">
          <div className="text-sm text-terracotta dark:text-sage font-bold mb-2">{year}</div>
          <h3 className="font-serif text-2xl text-earth dark:text-cream mb-2">{title}</h3>
          <p className="text-stone dark:text-ash leading-relaxed">{description}</p>
        </div>
      </div>
      <div className="w-2/12 flex justify-center">
        <div className="w-4 h-4 bg-terracotta dark:bg-sage rounded-full border-4 border-cream dark:border-charcoal"></div>
      </div>
      <div className="w-5/12"></div>
    </div>
  );
}

function ValueCard({ title, description, icon }: {
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <div className="card p-8 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="font-serif text-2xl text-earth dark:text-cream mb-4">{title}</h3>
      <p className="text-stone dark:text-ash leading-relaxed">{description}</p>
    </div>
  );
}

function PlaceCard({ place, description, memory }: {
  place: string;
  description: string;
  memory: string;
}) {
  return (
    <div className="card p-8">
      <h3 className="font-serif text-2xl text-earth dark:text-cream mb-4">{place}</h3>
      <p className="text-stone dark:text-ash leading-relaxed mb-4">{description}</p>
      <div className="pt-4 border-t border-sand dark:border-slate">
        <p className="text-sm italic text-stone dark:text-ash">"{memory}"</p>
      </div>
    </div>
  );
}
