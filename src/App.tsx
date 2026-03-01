import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  MessageSquare, 
  MapPin, 
  ChevronRight, 
  CheckCircle2, 
  Trophy, 
  Target, 
  Users,
  ExternalLink,
  Lock,
  ShieldAlert
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { EditableText, EditableImage } from './components/Editable';
import { initialContent, SiteContent, Coach } from './types';

export default function App() {
  const [content, setContent] = useState<SiteContent>(() => {
    const saved = localStorage.getItem('golf-academy-content');
    if (!saved) return initialContent;
    try {
      const parsed = JSON.parse(saved);
      // Merge saved content with initialContent to ensure new sections are present
      return {
        ...initialContent,
        ...parsed,
        // Deep merge for objects that might have been added later
        juniorPrograms: { ...initialContent.juniorPrograms, ...(parsed.juniorPrograms || {}) },
        acceleratedLearning: { ...initialContent.acceleratedLearning, ...(parsed.acceleratedLearning || {}) },
        golfCamps: { ...initialContent.golfCamps, ...(parsed.golfCamps || {}) }
      };
    } catch (e) {
      return initialContent;
    }
  });
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    localStorage.setItem('golf-academy-content', JSON.stringify(content));
  }, [content]);

  const updateContent = (path: string, value: any) => {
    const newContent = { ...content };
    const keys = path.split('.');
    let current: any = newContent;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    setContent(newContent);
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen font-k2d selection:bg-golf-cyan selection:text-white">
      <Navbar 
        isAdmin={isAdmin} 
        setIsAdmin={setIsAdmin} 
        activeSection={activeSection} 
        scrollTo={scrollTo} 
      />

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <EditableImage
          src={content.hero.backgroundImage}
          onSave={(val) => updateContent('hero.backgroundImage', val)}
          isAdmin={isAdmin}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-golf-dark" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1 bg-golf-cyan text-white text-sm font-bold tracking-widest uppercase mb-6 rounded-full">
              <EditableText 
                value={content.hero.subtitle} 
                onSave={(val) => updateContent('hero.subtitle', val)} 
                isAdmin={isAdmin} 
              />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight leading-tight">
              <EditableText 
                value={content.hero.title} 
                onSave={(val) => updateContent('hero.title', val)} 
                isAdmin={isAdmin} 
              />
            </h1>
            <h2 className="text-3xl md:text-5xl font-medium text-golf-cyan mb-12">
              <EditableText 
                value={content.hero.titleZh} 
                onSave={(val) => updateContent('hero.titleZh', val)} 
                isAdmin={isAdmin} 
              />
            </h2>
            <button 
              onClick={() => scrollTo('about')}
              className="px-8 py-4 bg-white text-golf-dark font-bold rounded-full hover:bg-golf-cyan hover:text-white transition-all transform hover:scale-105 flex items-center gap-2 mx-auto"
            >
              Discover More <ChevronRight size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-12 h-1 bg-golf-cyan mb-6" />
              <h2 className="text-4xl font-bold mb-2">
                <EditableText 
                  value={content.about.title} 
                  onSave={(val) => updateContent('about.title', val)} 
                  isAdmin={isAdmin} 
                />
              </h2>
              <h3 className="text-3xl font-medium text-golf-cyan mb-8">
                <EditableText 
                  value={content.about.titleZh} 
                  onSave={(val) => updateContent('about.titleZh', val)} 
                  isAdmin={isAdmin} 
                />
              </h3>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <EditableText 
                  value={content.about.description} 
                  onSave={(val) => updateContent('about.description', val)} 
                  isAdmin={isAdmin} 
                  multiline
                />
                <div className="border-l-4 border-golf-cyan pl-6 italic">
                  <EditableText 
                    value={content.about.descriptionZh} 
                    onSave={(val) => updateContent('about.descriptionZh', val)} 
                    isAdmin={isAdmin} 
                    multiline
                  />
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <EditableImage
                src={content.about.image}
                onSave={(val) => updateContent('about.image', val)}
                isAdmin={isAdmin}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-golf-dark text-white p-8 rounded-2xl hidden lg:block">
                <div className="text-4xl font-bold text-golf-cyan mb-1">PGA & CGA</div>
                <div className="text-sm uppercase tracking-widest opacity-60">Certified Coaching</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trackman Section */}
      <section id="trackman" className="py-24 bg-golf-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              <EditableText 
                value={content.trackman.title} 
                onSave={(val) => updateContent('trackman.title', val)} 
                isAdmin={isAdmin} 
              />
            </h2>
            <h3 className="text-3xl font-medium text-golf-cyan">
              <EditableText 
                value={content.trackman.titleZh} 
                onSave={(val) => updateContent('trackman.titleZh', val)} 
                isAdmin={isAdmin} 
              />
            </h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                <div className="text-2xl font-medium italic mb-4">
                  "<EditableText 
                    value={content.trackman.quote} 
                    onSave={(val) => updateContent('trackman.quote', val)} 
                    isAdmin={isAdmin} 
                  />"
                </div>
                <div className="text-golf-cyan">
                  <EditableText 
                    value={content.trackman.quoteZh} 
                    onSave={(val) => updateContent('trackman.quoteZh', val)} 
                    isAdmin={isAdmin} 
                  />
                </div>
              </div>

              <div className="grid gap-4">
                {content.trackman.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                    <CheckCircle2 className="text-golf-cyan shrink-0 mt-1" />
                    <div>
                      <div className="font-bold text-lg">{feature}</div>
                      <div className="text-sm opacity-60">{content.trackman.featuresZh[idx]}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <EditableImage
                src={content.trackman.image}
                onSave={(val) => updateContent('trackman.image', val)}
                isAdmin={isAdmin}
                className="rounded-2xl shadow-2xl border border-white/10"
              />
              <div className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded font-bold tracking-tighter">
                TRACKMAN
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Junior Programs Section */}
      <section id="juniors" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="order-2 md:order-1"
            >
              <EditableImage
                src={content.juniorPrograms.image}
                onSave={(val) => updateContent('juniorPrograms.image', val)}
                isAdmin={isAdmin}
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <div className="w-12 h-1 bg-golf-cyan mb-6" />
              <h2 className="text-4xl font-bold mb-2">
                <EditableText 
                  value={content.juniorPrograms.title} 
                  onSave={(val) => updateContent('juniorPrograms.title', val)} 
                  isAdmin={isAdmin} 
                />
              </h2>
              <h3 className="text-3xl font-medium text-golf-cyan mb-8">
                <EditableText 
                  value={content.juniorPrograms.titleZh} 
                  onSave={(val) => updateContent('juniorPrograms.titleZh', val)} 
                  isAdmin={isAdmin} 
                />
              </h3>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <EditableText 
                  value={content.juniorPrograms.description} 
                  onSave={(val) => updateContent('juniorPrograms.description', val)} 
                  isAdmin={isAdmin} 
                  multiline
                />
                <div className="border-l-4 border-golf-cyan pl-6 italic">
                  <EditableText 
                    value={content.juniorPrograms.descriptionZh} 
                    onSave={(val) => updateContent('juniorPrograms.descriptionZh', val)} 
                    isAdmin={isAdmin} 
                    multiline
                  />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-24">
            {content.juniorPrograms.packages.map((pkg, idx) => (
              <div key={idx} className="bg-golf-light p-8 rounded-2xl border border-gray-100 hover:border-golf-cyan transition-all group">
                <h4 className="text-xl font-bold mb-1">{pkg.name}</h4>
                <div className="text-golf-cyan text-sm mb-4 uppercase tracking-widest">{pkg.nameZh}</div>
                <div className="text-3xl font-bold mb-4">{pkg.price}</div>
                <div className="text-gray-500 text-sm">{pkg.details}</div>
              </div>
            ))}
          </div>

          <div className="bg-golf-dark rounded-3xl p-12 text-white">
            <h4 className="text-2xl font-bold mb-12 text-center">Junior Success Stories</h4>
            <div className="grid md:grid-cols-2 gap-12">
              {content.juniorPrograms.testimonials.map((t, idx) => (
                <div key={idx} className="relative">
                  <div className="text-5xl text-golf-cyan/20 absolute -top-6 -left-4 font-serif">"</div>
                  <div className="relative z-10">
                    <p className="text-lg italic mb-4 leading-relaxed">
                      <EditableText 
                        value={t.quote} 
                        onSave={(val) => {
                          const newJuniors = { ...content.juniorPrograms };
                          newJuniors.testimonials[idx].quote = val;
                          updateContent('juniorPrograms', newJuniors);
                        }} 
                        isAdmin={isAdmin} 
                        multiline
                      />
                    </p>
                    <p className="text-white/60 text-sm mb-6">
                      <EditableText 
                        value={t.quoteZh} 
                        onSave={(val) => {
                          const newJuniors = { ...content.juniorPrograms };
                          newJuniors.testimonials[idx].quoteZh = val;
                          updateContent('juniorPrograms', newJuniors);
                        }} 
                        isAdmin={isAdmin} 
                        multiline
                      />
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-golf-cyan rounded-full flex items-center justify-center font-bold text-sm">
                        {t.name[0]}
                      </div>
                      <div>
                        <div className="font-bold">{t.name}</div>
                        <div className="text-xs opacity-50">Age {t.age}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accelerated Learning Section */}
      <section id="alp" className="py-24 bg-golf-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-2">
              <EditableText 
                value={content.acceleratedLearning.title} 
                onSave={(val) => updateContent('acceleratedLearning.title', val)} 
                isAdmin={isAdmin} 
              />
            </h2>
            <h3 className="text-3xl font-medium text-golf-cyan">
              <EditableText 
                value={content.acceleratedLearning.titleZh} 
                onSave={(val) => updateContent('acceleratedLearning.titleZh', val)} 
                isAdmin={isAdmin} 
              />
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="text-xl text-gray-700 leading-relaxed">
                <EditableText 
                  value={content.acceleratedLearning.description} 
                  onSave={(val) => updateContent('acceleratedLearning.description', val)} 
                  isAdmin={isAdmin} 
                  multiline
                />
              </div>
              <div className="text-lg text-golf-dark italic border-l-4 border-golf-cyan pl-6">
                <EditableText 
                  value={content.acceleratedLearning.descriptionZh} 
                  onSave={(val) => updateContent('acceleratedLearning.descriptionZh', val)} 
                  isAdmin={isAdmin} 
                  multiline
                />
              </div>
            </div>
            <div className="grid gap-6">
              {content.acceleratedLearning.features.map((f, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg">{f.title}</h4>
                    <span className="text-golf-cyan font-bold">{f.titleZh}</span>
                  </div>
                  <p className="text-gray-500 text-sm">{f.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Golf Camps Section */}
      <section id="camps" className="py-24 bg-golf-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-2">
              <EditableText 
                value={content.golfCamps.title} 
                onSave={(val) => updateContent('golfCamps.title', val)} 
                isAdmin={isAdmin} 
              />
            </h2>
            <h3 className="text-3xl font-medium text-golf-cyan">
              <EditableText 
                value={content.golfCamps.titleZh} 
                onSave={(val) => updateContent('golfCamps.titleZh', val)} 
                isAdmin={isAdmin} 
              />
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="text-lg opacity-80">
                <EditableText 
                  value={content.golfCamps.description} 
                  onSave={(val) => updateContent('golfCamps.description', val)} 
                  isAdmin={isAdmin} 
                  multiline
                />
              </div>
              <div className="text-lg text-golf-cyan italic border-l-4 border-golf-cyan pl-6">
                <EditableText 
                  value={content.golfCamps.descriptionZh} 
                  onSave={(val) => updateContent('golfCamps.descriptionZh', val)} 
                  isAdmin={isAdmin} 
                  multiline
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                <h4 className="text-xl font-bold mb-6 text-golf-cyan uppercase tracking-widest text-sm">Local Camps</h4>
                <ul className="space-y-4">
                  {content.golfCamps.localCamps.map((camp, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-golf-cyan" />
                      <span>{camp}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                <h4 className="text-xl font-bold mb-6 text-golf-cyan uppercase tracking-widest text-sm">Destination Camps</h4>
                <ul className="space-y-4">
                  {content.golfCamps.destinationCamps.map((camp, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <MapPin size={18} className="text-golf-cyan shrink-0 mt-1" />
                      <span className="text-sm">{camp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coaches Section */}
      <section id="coaches" className="py-24 bg-golf-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-2">Coach Bios</h2>
            <h3 className="text-3xl font-medium text-golf-cyan">教练介绍</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {content.coaches.map((coach, coachIdx) => (
              <motion.div
                key={coach.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: coachIdx * 0.1 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col"
              >
                <div className="relative h-80">
                  <EditableImage
                    src={coach.image}
                    onSave={(val) => {
                      const newCoaches = [...content.coaches];
                      newCoaches[coachIdx].image = val;
                      updateContent('coaches', newCoaches);
                    }}
                    isAdmin={isAdmin}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                    <h4 className="text-2xl font-bold">{coach.name}</h4>
                    <p className="text-golf-cyan text-sm font-medium uppercase tracking-wider">{coach.title}</p>
                  </div>
                </div>
                <div className="p-6 flex-grow">
                  <div className="text-gray-600 mb-4 text-sm leading-relaxed">
                    <EditableText 
                      value={coach.bio} 
                      onSave={(val) => {
                        const newCoaches = [...content.coaches];
                        newCoaches[coachIdx].bio = val;
                        updateContent('coaches', newCoaches);
                      }} 
                      isAdmin={isAdmin} 
                      multiline
                    />
                  </div>
                  <div className="text-golf-dark font-medium text-sm border-t pt-4">
                    <EditableText 
                      value={coach.bioZh} 
                      onSave={(val) => {
                        const newCoaches = [...content.coaches];
                        newCoaches[coachIdx].bioZh = val;
                        updateContent('coaches', newCoaches);
                      }} 
                      isAdmin={isAdmin} 
                      multiline
                    />
                  </div>
                </div>
                <div className="bg-golf-dark p-6">
                  <h5 className="text-white text-xs uppercase tracking-widest mb-4 opacity-60">Private Lesson Rates</h5>
                  <div className="grid grid-cols-3 gap-2">
                    {coach.rates.map((rate, rIdx) => (
                      <div key={rIdx} className="text-center">
                        <div className="text-golf-cyan text-lg font-bold">{rate.lessons}</div>
                        <div className="text-[10px] text-white/40 uppercase">Lessons</div>
                        <div className="text-white text-sm mt-1">¥{rate.total.toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Members Portal Section */}
      <section id="portal" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-golf-dark rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-20 text-white">
              <div className="flex items-center gap-3 text-golf-cyan mb-8">
                <Lock size={24} />
                <span className="uppercase tracking-[0.3em] font-bold text-sm">Members Only</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Members Portal</h2>
              <p className="text-xl text-white/70 mb-12 leading-relaxed">
                Access your personalized swing data, track your progress over time, and book lessons directly with our coaches.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-golf-cyan">
                    <Target size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">TrackMan Data Sync</h4>
                    <p className="text-sm text-white/50">View all your session metrics in one place.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-golf-cyan">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Coach Feedback</h4>
                    <p className="text-sm text-white/50">Direct messaging and video reviews from your coach.</p>
                  </div>
                </div>
              </div>
              <div className="mt-12 flex flex-wrap gap-4">
                {/* Integration Note: This button can be linked to an Airtable form or a Firebase Auth flow */}
                <button 
                  onClick={() => window.open('https://airtable.com', '_blank')}
                  className="px-8 py-4 bg-golf-cyan text-white font-bold rounded-xl hover:bg-blue-600 transition-all flex items-center gap-2"
                >
                  Login to Portal <ExternalLink size={18} />
                </button>
                <button className="px-8 py-4 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all">
                  Register Now
                </button>
              </div>
            </div>
            <div className="lg:w-1/2 bg-golf-cyan/10 relative min-h-[400px]">
              <div className="absolute inset-0 flex items-center justify-center p-12">
                <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm transform rotate-2">
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 bg-golf-dark rounded-full" />
                    <div className="text-right">
                      <div className="text-xs text-gray-400 uppercase">Handicap</div>
                      <div className="text-2xl font-bold text-golf-cyan">12.4</div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 bg-gray-100 rounded-full w-3/4" />
                    <div className="h-4 bg-gray-100 rounded-full w-1/2" />
                    <div className="h-24 bg-golf-cyan/5 rounded-xl border-2 border-dashed border-golf-cyan/20 flex items-center justify-center text-golf-cyan/40">
                      <Target size={32} />
                    </div>
                  </div>
                  <div className="mt-8 pt-8 border-t border-gray-100 flex justify-between">
                    <div className="text-center">
                      <div className="text-lg font-bold">85</div>
                      <div className="text-[10px] text-gray-400 uppercase">Avg Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold">245</div>
                      <div className="text-[10px] text-gray-400 uppercase">Avg Drive</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold">12</div>
                      <div className="text-[10px] text-gray-400 uppercase">Lessons</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="bg-golf-dark text-white py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-golf-cyan rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-white fill-current">
                    <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xl font-bold tracking-tighter block leading-none">UP & DOWN</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] opacity-60">Golf Academy</span>
                </div>
              </div>
              <p className="text-white/50 max-w-md mb-8 leading-relaxed">
                Elevating golf performance through world-class coaching and cutting-edge technology. Join our community of dedicated golfers today.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-golf-cyan transition-colors">
                  <MessageSquare size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-golf-cyan transition-colors">
                  <Users size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-8 uppercase tracking-widest text-sm">Contact Us</h4>
              <ul className="space-y-4 text-white/60">
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-golf-cyan" />
                  <span>{content.contact.phone}</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageSquare size={18} className="text-golf-cyan" />
                  <span>WeChat: {content.contact.wechat}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-golf-cyan shrink-0 mt-1" />
                  <span>{content.contact.address}</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-8 uppercase tracking-widest text-sm">Quick Links</h4>
              <ul className="space-y-4 text-white/60">
                <li><button onClick={() => scrollTo('home')} className="hover:text-golf-cyan transition-colors">Home</button></li>
                <li><button onClick={() => scrollTo('about')} className="hover:text-golf-cyan transition-colors">About Academy</button></li>
                <li><button onClick={() => scrollTo('trackman')} className="hover:text-golf-cyan transition-colors">TrackMan Tech</button></li>
                <li><button onClick={() => scrollTo('juniors')} className="hover:text-golf-cyan transition-colors">Junior Programs</button></li>
                <li><button onClick={() => scrollTo('alp')} className="hover:text-golf-cyan transition-colors">Accelerated Learning</button></li>
                <li><button onClick={() => scrollTo('camps')} className="hover:text-golf-cyan transition-colors">Golf Camps</button></li>
                <li><button onClick={() => scrollTo('coaches')} className="hover:text-golf-cyan transition-colors">Our Coaches</button></li>
                <li><button onClick={() => scrollTo('portal')} className="hover:text-golf-cyan transition-colors">Members Portal</button></li>
              </ul>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-white/5 text-center text-white/30 text-sm">
            © {new Date().getFullYear()} Up & Down Golf Academy. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Admin Indicator */}
      {isAdmin && (
        <div className="fixed bottom-6 right-6 z-50 bg-golf-cyan text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-bounce">
          <ShieldAlert size={20} />
          <span className="font-bold uppercase tracking-widest text-xs">Admin Editing Mode Active</span>
        </div>
      )}
    </div>
  );
}
