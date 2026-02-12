import Layout from '@/components/layout/Layout';
import projectsData from '@/data/projects.json';

export default function Work() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 px-6 bg-gradient-to-b from-sand to-cream dark:from-charcoal dark:to-slate">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="section-title">What I Do</h1>
          <p className="section-subtitle mx-auto">
            Building things that matter, solving problems creatively, 
            and constantly learning along the way.
          </p>
        </div>
      </section>

      {/* Current Role */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="card p-12">
            <div className="text-sm text-terracotta dark:text-sage mb-2 uppercase tracking-wide">
              Currently
            </div>
            <h2 className="font-serif text-3xl text-earth dark:text-cream mb-4">
              Full-Stack Developer
            </h2>
            <p className="text-xl text-stone dark:text-ash leading-relaxed mb-6">
              I build web applications that solve real problems for real people. 
              My focus is on creating intuitive, performant, and beautiful user experiences.
            </p>
            <div className="flex flex-wrap gap-2">
              {['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'].map((skill) => (
                <span key={skill} className="px-4 py-2 bg-sand dark:bg-slate text-earth dark:text-cream rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 px-6 bg-white dark:bg-slate">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-center mb-12">Skills & Expertise</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <SkillCard
              category="Frontend"
              skills={[
                'React & Next.js',
                'TypeScript',
                'Tailwind CSS',
                'Responsive Design',
                'Web Accessibility',
                'Performance Optimization'
              ]}
            />
            <SkillCard
              category="Backend"
              skills={[
                'Node.js & Express',
                'RESTful APIs',
                'PostgreSQL',
                'MongoDB',
                'Authentication & Security',
                'Serverless Functions'
              ]}
            />
            <SkillCard
              category="Tools & Other"
              skills={[
                'Git & GitHub',
                'Docker',
                'CI/CD',
                'Figma',
                'Agile/Scrum',
                'Technical Writing'
              ]}
            />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title mb-12">Featured Projects</h2>
          
          <div className="space-y-12">
            {projectsData.map((project, index) => (
              <ProjectShowcase
                key={project.id}
                project={project}
                reverse={index % 2 !== 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="py-16 px-6 bg-sand dark:bg-charcoal">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title text-center mb-16">Career Journey</h2>
          
          <div className="space-y-8">
            <CareerItem
              year="2024 - Present"
              role="Full-Stack Developer"
              company="Tech Startup Inc."
              description="Building scalable web applications using modern tech stack. Led the redesign of the main product, improving user engagement by 40%."
              achievements={[
                'Architected and built new dashboard feature used by 10k+ users',
                'Reduced page load time by 60% through optimization',
                'Mentored 3 junior developers'
              ]}
            />
            <CareerItem
              year="2022 - 2024"
              role="Frontend Developer"
              company="Digital Agency Co."
              description="Developed custom websites and web applications for clients across various industries."
              achievements={[
                'Delivered 15+ client projects on time and within budget',
                'Implemented design system used across all projects',
                'Improved accessibility compliance to WCAG AA standards'
              ]}
            />
            <CareerItem
              year="2020 - 2022"
              role="Junior Developer"
              company="SaaS Company"
              description="Started my professional journey, learning the fundamentals and contributing to product features."
              achievements={[
                'Shipped first feature within first month',
                'Fixed 200+ bugs and improved code quality',
                'Participated in code reviews and pair programming'
              ]}
            />
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-title mb-8">My Approach</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <PhilosophyCard
              emoji="👥"
              title="User-First"
              description="Every line of code should serve the end user. Empathy drives better products."
            />
            <PhilosophyCard
              emoji="🎨"
              title="Craft Matters"
              description="Attention to detail separates good from great. Pixel-perfect execution, clean code, thoughtful UX."
            />
            <PhilosophyCard
              emoji="📚"
              title="Always Learning"
              description="Technology evolves rapidly. Stay curious, stay humble, never stop improving."
            />
          </div>

          <blockquote className="text-2xl font-serif text-earth dark:text-cream leading-relaxed italic">
            "The best code is code that doesn't need to be written. 
            The second best is code that anyone can understand."
          </blockquote>
        </div>
      </section>

      {/* Let's Work Together */}
      <section className="py-16 px-6 bg-white dark:bg-slate">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-title mb-6">Let's Work Together</h2>
          <p className="text-xl text-stone dark:text-ash leading-relaxed mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. 
            Whether you have a question or just want to say hi, I'll do my best to get back to you!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:your.email@example.com" className="btn-primary">
              Send Me an Email
            </a>
            <a href="https://github.com/yourusername" className="btn-secondary">
              View My GitHub
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function SkillCard({ category, skills }: {
  category: string;
  skills: string[];
}) {
  return (
    <div className="card p-8">
      <h3 className="font-serif text-2xl text-earth dark:text-cream mb-6 text-center">
        {category}
      </h3>
      <ul className="space-y-3">
        {skills.map((skill) => (
          <li key={skill} className="text-stone dark:text-ash flex items-center gap-2">
            <span className="text-terracotta dark:text-sage">✓</span>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectShowcase({ project, reverse }: {
  project: any;
  reverse: boolean;
}) {
  return (
    <div className={`card overflow-hidden flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
      <div className="md:w-1/2 bg-gradient-to-br from-sand to-terracotta dark:from-slate dark:to-sage p-12 flex items-center justify-center">
        <div className="text-6xl">🚀</div>
      </div>
      <div className="md:w-1/2 p-8 flex flex-col justify-center">
        <h3 className="font-serif text-3xl text-earth dark:text-cream mb-4">
          {project.title}
        </h3>
        <p className="text-stone dark:text-ash leading-relaxed mb-6">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech?.map((tech: string) => (
            <span key={tech} className="text-xs px-3 py-1 bg-sand dark:bg-slate text-earth dark:text-cream rounded-full">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          {project.link && (
            <a href={project.link} className="text-terracotta dark:text-sage hover:underline">
              View Project →
            </a>
          )}
          {project.github && (
            <a href={project.github} className="text-terracotta dark:text-sage hover:underline">
              View Code →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function CareerItem({ year, role, company, description, achievements }: {
  year: string;
  role: string;
  company: string;
  description: string;
  achievements: string[];
}) {
  return (
    <div className="bg-white dark:bg-slate p-8 rounded-lg">
      <div className="flex flex-col md:flex-row md:items-start gap-6">
        <div className="md:w-1/4">
          <div className="text-sm text-terracotta dark:text-sage font-bold mb-2">{year}</div>
          <h3 className="font-serif text-xl text-earth dark:text-cream mb-1">{role}</h3>
          <p className="text-stone dark:text-ash text-sm">{company}</p>
        </div>
        <div className="md:w-3/4">
          <p className="text-stone dark:text-ash leading-relaxed mb-4">{description}</p>
          <ul className="space-y-2">
            {achievements.map((achievement, i) => (
              <li key={i} className="text-sm text-stone dark:text-ash flex items-start gap-2">
                <span className="text-terracotta dark:text-sage mt-1">•</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function PhilosophyCard({ emoji, title, description }: {
  emoji: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="font-serif text-xl text-earth dark:text-cream mb-3">{title}</h3>
      <p className="text-stone dark:text-ash text-sm leading-relaxed">{description}</p>
    </div>
  );
}
