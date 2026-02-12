import Layout from '@/components/layout/Layout';
import charactersData from '@/data/characters.json';

export default function CecePage() {
  const cece = charactersData.find(c => c.id === 'cece');
  
  if (!cece) return null;

  return (
    <Layout>
      {/* 角色 Hero */}
      <section 
        className="py-20 px-6 min-h-[60vh] flex items-center"
        style={{ 
          background: `linear-gradient(135deg, ${cece.colors.bg}, ${cece.colors.accent}40)`
        }}
      >
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="text-9xl mb-6">{cece.avatar}</div>
          <h1 
            className="font-serif text-6xl mb-4"
            style={{ color: cece.colors.primary }}
          >
            {cece.fullName}
          </h1>
          <p 
            className="text-2xl mb-6"
            style={{ color: cece.colors.secondary }}
          >
            {cece.title}
          </p>
          <p className="text-xl text-stone dark:text-ash leading-relaxed max-w-2xl mx-auto">
            {cece.description}
          </p>
        </div>
      </section>

      {/* 兴趣领域 */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title mb-12 text-center">研究领域</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cece.interests.map((interest, i) => (
              <div
                key={i}
                className="p-6 rounded-lg card"
                style={{ 
                  borderLeft: `4px solid ${cece.colors.primary}`,
                  backgroundColor: `${cece.colors.bg}`
                }}
              >
                <h3 
                  className="font-serif text-lg mb-2"
                  style={{ color: cece.colors.primary }}
                >
                  {interest}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 最近思考 */}
      <section 
        className="py-16 px-6"
        style={{ backgroundColor: `${cece.colors.accent}20` }}
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-8 text-center">最近的思考</h2>
          <div 
            className="p-8 rounded-lg"
            style={{ backgroundColor: cece.colors.bg }}
          >
            <p 
              className="text-2xl font-serif italic leading-relaxed text-center"
              style={{ color: cece.colors.primary }}
            >
              "{cece.recentThought}"
            </p>
          </div>
        </div>
      </section>

      {/* 内容区域 - 这里可以添加博客文章、笔记等 */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-12">近期写作</h2>
          
          {/* 示例文章卡片 */}
          <div className="space-y-6">
            <ArticleCard
              title="存在主义视角下的政治参与"
              date="2026-02-05"
              excerpt="萨特说'存在先于本质'，但在政治结构中，我们的存在是否真的自由..."
              color={cece.colors.primary}
            />
            <ArticleCard
              title="梅洛庞帝《知觉现象学》翻译笔记"
              date="2026-01-28"
              excerpt="身体不是客体，而是我们存在于世界的方式..."
              color={cece.colors.primary}
            />
            <ArticleCard
              title="当代政治哲学的困境与出路"
              date="2026-01-15"
              excerpt="在后现代的语境中，传统政治哲学面临着前所未有的挑战..."
              color={cece.colors.primary}
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}

function ArticleCard({ title, date, excerpt, color }: {
  title: string;
  date: string;
  excerpt: string;
  color: string;
}) {
  return (
    <div className="card p-6 hover:shadow-lg transition-shadow cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <h3 
          className="font-serif text-2xl"
          style={{ color }}
        >
          {title}
        </h3>
        <span className="text-sm text-stone dark:text-ash whitespace-nowrap ml-4">
          {date}
        </span>
      </div>
      <p className="text-stone dark:text-ash leading-relaxed">
        {excerpt}
      </p>
      <div className="mt-4">
        <span 
          className="text-sm hover:underline"
          style={{ color }}
        >
          阅读全文 →
        </span>
      </div>
    </div>
  );
}
