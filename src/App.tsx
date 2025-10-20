import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Code2, Palette, Zap, ChevronDown, ExternalLink, Menu, X, Filter, Send } from 'lucide-react';

import img from '../dist/assets/Unknown.jpeg'
import img2 from '../dist/assets/index.jpeg'
import img3 from '../dist/assets/flowers.svg'
import img4 from '../dist/assets/phone1.jpeg'
import img5 from '../dist/assets/parish.jpeg'



function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>('Все');
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = [
    'HTML/CSS',
    'JavaScript',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Git',
    'Responsive Design',
    'UI/UX'
  ];

  const projects = [
    {
      title: 'Цветочный магазин',
      description: '',
      img: img3,
      tech: ['React', 'Tailwind CSS', 'JavaScript'],
      category: 'React',
      github: 'https://github.com/Aruuke1234/flower',
      demo: 'https://demo.com'
    },
    {
      title: 'Суши сайт',
      description: 'Сайт азиатской кухни',
      img: img,
      tech: ['React', 'CSS Animations', 'TypeScript'],
      category: 'React',
      github: 'https://github.com/Aruuke1234/such-project',
      demo: 'https://demo.com'
    },
    {
      title: 'Сайт мужской обуви',
      description: 'Сайт для красивых спортивных ботинок',
      img: img2,
      tech: ['HTML', 'CSS', 'JavaScript'],
      category: 'JavaScript',
      github: 'https://github.com/Aruuke1234/foot-project',
      demo: 'https://demo.com'
    },
    {
      title: 'С помощью редакс сайт',
      description: 'Функциональный менеджер задач с локальным хранилищем',
      img: img4,
      tech: ['React', 'LocalStorage', 'Tailwind'],
      category: 'React',
      github: 'https://github.com/Aruuke1234/redux-project',
      demo: 'https://demo.com'
    },
    {
      title: 'My private site',
      description: 'Административная панель с графиками',
      img: img5,
      tech: ['React', 'TypeScript', 'Chart.js'],
      category: 'TypeScript',
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  ];

  const categories = ['Все', 'React', 'JavaScript', ];
  const filteredProjects = selectedFilter === 'Все'
    ? projects
    : projects.filter(p => p.category === selectedFilter);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');

    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => {
        setContactModalOpen(false);
        setFormStatus('idle');
        setFormData({ name: '', email: '', message: '' });
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 text-white">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-slate-900/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}>
        <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="#" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
            АО
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-300 hover:text-white transition-colors">Обо мне</a>
            <a href="#projects" className="text-gray-300 hover:text-white transition-colors">Проекты</a>
            <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Контакты</a>
            <button
              onClick={() => setContactModalOpen(true)}
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              Связаться
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-md border-t border-white/10">
            <div className="px-4 py-6 flex flex-col gap-4">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-300 hover:text-white transition-colors py-2"
              >
                Обо мне
              </a>
              <a
                href="#projects"
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-300 hover:text-white transition-colors py-2"
              >
                Проекты
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-300 hover:text-white transition-colors py-2"
              >
                Контакты
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setContactModalOpen(true);
                }}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full font-semibold text-center hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                Связаться
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className={`max-w-4xl mx-auto text-center z-10 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>

          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text animate-gradient">
            Арууке Орозбаева
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-6">
            Frontend Разработчица
          </p>

          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Создаю современные и красивые веб-приложения с вниманием к деталям
          </p>

          <div className="flex gap-4 justify-center mb-12">
            <a href="#contact" className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all transform hover:scale-110">
              <Github className="w-6 h-6" />
            </a>
            <a href="#contact" className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all transform hover:scale-110">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#contact" className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all transform hover:scale-110">
              <Mail className="w-6 h-6" />
            </a>
          </div>

          <ChevronDown className="w-8 h-8 mx-auto animate-bounce" />
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4" id="about">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
            Обо мне
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 transform ${
              scrollY > 200 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-purple-400/50 transition-all">
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  Привет! Меня зовут Арууке, мне 16 лет, и я учусь в школе №86.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  Я начинающая frontend-разработчица с 3-месячным опытом создания веб-приложений.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Мне нравится превращать идеи в красивые и функциональные интерфейсы, которые радуют пользователей.
                </p>
              </div>
            </div>

            <div className={`grid grid-cols-2 gap-4 transition-all duration-1000 delay-300 transform ${
              scrollY > 200 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 p-6 rounded-xl border border-blue-400/20 hover:scale-105 transition-transform">
                <Code2 className="w-12 h-12 mb-4 text-blue-400" />
                <h3 className="font-semibold text-lg mb-2">Чистый код</h3>
                <p className="text-gray-400 text-sm">Пишу понятный и поддерживаемый код</p>
              </div>

              <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 p-6 rounded-xl border border-purple-400/20 hover:scale-105 transition-transform">
                <Palette className="w-12 h-12 mb-4 text-purple-400" />
                <h3 className="font-semibold text-lg mb-2">Дизайн</h3>
                <p className="text-gray-400 text-sm">Создаю красивые интерфейсы</p>
              </div>

              <div className="bg-gradient-to-br from-pink-500/20 to-pink-600/20 p-6 rounded-xl border border-pink-400/20 hover:scale-105 transition-transform">
                <Zap className="w-12 h-12 mb-4 text-pink-400" />
                <h3 className="font-semibold text-lg mb-2">Быстрое обучение</h3>
                <p className="text-gray-400 text-sm">Всегда готова к новому</p>
              </div>

              <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 p-6 rounded-xl border border-cyan-400/20 hover:scale-105 transition-transform">
                <Mail className="w-12 h-12 mb-4 text-cyan-400" />
                <h3 className="font-semibold text-lg mb-2">Коммуникация</h3>
                <p className="text-gray-400 text-sm">Открыта к обратной связи</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Навыки
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className={`px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 hover:border-purple-400/50 hover:bg-white/10 transition-all transform hover:scale-110 cursor-pointer ${
                  scrollY > 600 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <span className="text-lg font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-4" id="projects">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-400 to-blue-400 text-transparent bg-clip-text">
            Проекты
          </h2>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedFilter(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${
                  selectedFilter === category
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'bg-white/5 backdrop-blur-sm text-gray-300 border border-white/10 hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.title}
                className={`bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-cyan-400/50 transition-all transform hover:scale-105 hover:-translate-y-2 ${
                  scrollY > 1000 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div  className="w-full h-40 from-cyan-500/20 to-blue-500/20 rounded-xl mb-4 flex items-center justify-center">
                  <img className='w-full h-full' src={project.img} alt="" />
                </div>

                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all border border-white/10"
                  >
                    <Github className="w-4 h-4" />
                    <span className="text-sm font-medium">GitHub</span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:shadow-lg hover:shadow-cyan-500/50 rounded-lg transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="text-sm font-medium">Demo</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-black/20" id="contact">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-pink-400 to-purple-400 text-transparent bg-clip-text">
            Свяжитесь со мной
          </h2>

          <p className="text-xl text-gray-300 mb-12">
            Открыта для новых проектов и возможностей!
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a
              href="mailto:aruuke.orozbaeva@example.com"
              className="flex flex-col items-center gap-3 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-blue-400/50 hover:bg-white/10 transition-all transform hover:scale-105"
            >
              <Mail className="w-12 h-12 text-blue-400" />
              <span className="font-semibold">Email</span>
              <span className="text-sm text-gray-400">aruuke@example.com</span>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-purple-400/50 hover:bg-white/10 transition-all transform hover:scale-105"
            >
              <Github className="w-12 h-12 text-purple-400" />
              <span className="font-semibold">GitHub</span>
              <span className="text-sm text-gray-400">@aruuke</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-400/50 hover:bg-white/10 transition-all transform hover:scale-105"
            >
              <Linkedin className="w-12 h-12 text-cyan-400" />
              <span className="font-semibold">LinkedIn</span>
              <span className="text-sm text-gray-400">Арууке Орозбаева</span>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => setContactModalOpen(true)}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105"
            >
              Написать письмо
            </button>
            <a
              href="#about"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full font-semibold text-lg border border-white/20 hover:bg-white/20 transition-all transform hover:scale-105"
            >
              Скачать резюме
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2025 Арууке Орозбаева. Все права защищены.</p>
        </div>
      </footer>

      {/* Contact Modal */}
      {contactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setContactModalOpen(false)}
          ></div>

          <div className="relative bg-slate-900 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl animate-slideUp">
            <button
              onClick={() => setContactModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="mb-6">
              <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                Свяжитесь со мной
              </h3>
              <p className="text-gray-400">Заполните форму ниже, и я свяжусь с вами в ближайшее время</p>
            </div>

            {formStatus === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-400" />
                </div>
                <h4 className="text-xl font-semibold text-green-400 mb-2">Отправлено!</h4>
                <p className="text-gray-400">Спасибо за ваше сообщение. Я свяжусь с вами скоро.</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Имя</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all text-white placeholder-gray-500"
                    placeholder="Ваше имя"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all text-white placeholder-gray-500"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Сообщение</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all text-white placeholder-gray-500 resize-none"
                    placeholder="Ваше сообщение..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {formStatus === 'sending' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Отправка...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Отправить</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
