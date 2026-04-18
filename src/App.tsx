import { useEffect } from 'react'
import {
  Blend,
  DoorOpen,
  Phone,
  PanelsTopLeft,
  ShieldCheck,
  SquareDashedBottom,
  VenetianMask,
} from 'lucide-react'
import photo1 from './assets/photo1.jpeg'
import photo2 from './assets/photo2.jpeg'
import photo3 from './assets/photo3.jpeg'
import photo4 from './assets/photo4.jpeg'
import instagramIcon from './assets/instagram.png'
import logo from './assets/logo.png'
import './App.css'

const PHONE_DISPLAY = '+90 544 413 0923'
const PHONE_LINK = 'tel:+905444130923'
const INSTAGRAM_URL =
  'https://www.instagram.com/ikra_plise_dekor?igsh=aGd3anJrZTcwdmJ2'

const services = [
  {
    title: 'Akordiyon Sineklik',
    description:
      'Dar ve geniş açıklıklarda pratik kullanım sunan akordiyon sistemler, kapı geçişlerinde şık ve uzun ömürlü bir çözüm sağlar.',
    icon: Blend,
  },
  {
    title: 'Plise Sineklik',
    description:
      'Modern görünümü, sessiz çalışması ve yer tasarrufu sağlayan yapısıyla Osmaniye plise sineklik taleplerinde öne çıkan modellerden biridir.',
    icon: VenetianMask,
  },
  {
    title: 'Menteşeli Sineklik',
    description:
      'Klasik ama sağlam bir kullanım isteyenler için ideal olan menteşeli sineklik modelleri, pencere ve balkon kapılarında güven verir.',
    icon: DoorOpen,
  },
  {
    title: 'Kapı Sineklik',
    description:
      'Sık kullanılan kapılar için dayanıklı, kolay açılıp kapanan ve günlük yaşamı yormayan özel ölçü kapı sineklik çözümleri sunuyoruz.',
    icon: PanelsTopLeft,
  },
  {
    title: 'Pencere Sineklik',
    description:
      'Pencere ölçünüze göre hazırlanan sineklikler, hava akışını kesmeden haşerelere karşı konforlu ve temiz bir koruma sağlar.',
    icon: SquareDashedBottom,
  },
] as const

const advantages = [
  'Ölçüye özel üretim ve yerinde keşif',
  'Dayanıklı malzeme ve düzgün montaj',
  'Mekana yakışan estetik görünüm',
  'Günlük kullanımda kolay açılıp kapanan sistemler',
  'Hızlı iletişim ve net fiyatlandırma',
  'Osmaniye merkez ve ilçelerine yerel hizmet',
] as const

const serviceAreas = [
  'Bahçe',
  'Düziçi',
  'Hasanbeyli',
  'Kadirli',
  'Sumbas',
  'Toprakkale',
] as const

const gallery = [
  {
    src: photo1,
    alt: 'Osmaniye sineklik uygulamasında premium pencere sistemi detayı',
    label: 'Pencere Uygulaması',
  },
  {
    src: photo2,
    alt: 'Osmaniye plise sineklik montajı ile modern ve temiz görünüm',
    label: 'Plise Sineklik',
  },
  {
    src: photo3,
    alt: 'Osmaniye kapı sineklik uygulamasında düzgün ray ve profil detayları',
    label: 'Kapı Sistemi',
  },
  {
    src: photo4,
    alt: 'Osmaniye akordiyon sineklik modelinde estetik montaj örneği',
    label: 'Akordiyon Model',
  },
] as const

const faqs = [
  {
    question: 'Osmaniye’de sineklik hizmeti veriyor musunuz?',
    answer:
      'Evet. Osmaniye merkezde ve en yakın ilçelerde yerinde ölçü alıp ihtiyaca uygun sineklik modelleri sunuyoruz.',
  },
  {
    question: 'Ölçüye özel sineklik yapıyor musunuz?',
    answer:
      'Tüm uygulamalar mekanın ölçüsüne göre hazırlanıyor. Bu sayede hem kullanım rahat oluyor hem de görünüm daha düzgün kalıyor.',
  },
  {
    question: 'Kapı ve pencere için farklı modeller var mı?',
    answer:
      'Evet. Kullanım alanına göre plise, akordiyon, menteşeli, kapı ve pencere sineklik alternatifleri sunuyoruz.',
  },
  {
    question: 'Hangi ilçelere hizmet veriyorsunuz?',
    answer:
      'Bahçe, Düziçi, Hasanbeyli, Kadirli, Sumbas ve Toprakkale başta olmak üzere Osmaniye genelinde hizmet veriyoruz.',
  },
  {
    question: 'İletişim için nasıl ulaşabilirim?',
    answer:
      'Telefon numaramızdan doğrudan arayabilir veya Instagram üzerinden yazarak keşif ve bilgi talep edebilirsiniz.',
  },
] as const

function App() {
  useEffect(() => {
    document.title =
      'Osmaniye Sineklik | Plise, Akordiyon ve Menteşeli Sineklik Sistemleri'

    const metaDescription = ensureMeta('name', 'description')
    metaDescription.setAttribute(
      'content',
      'Osmaniye Sineklik ile plise, akordiyon, menteşeli, kapı ve pencere sineklik çözümleri. Osmaniye merkez ve ilçelerine ölçüye özel yerel hizmet.'
    )

    const ogTitle = ensureMeta('property', 'og:title')
    ogTitle.setAttribute(
      'content',
      'Osmaniye Sineklik | Yerel Plise ve Akordiyon Sineklik Çözümleri'
    )

    const ogDescription = ensureMeta('property', 'og:description')
    ogDescription.setAttribute(
      'content',
      'Osmaniye merkez, Bahçe, Düziçi, Hasanbeyli, Kadirli, Sumbas ve Toprakkale için ölçüye özel sineklik hizmetleri.'
    )

    const ogType = ensureMeta('property', 'og:type')
    ogType.setAttribute('content', 'website')

    const ogLocale = ensureMeta('property', 'og:locale')
    ogLocale.setAttribute('content', 'tr_TR')

    const ogImage = ensureMeta('property', 'og:image')
    ogImage.setAttribute('content', `${window.location.origin}${photo1}`)

    const ogUrl = ensureMeta('property', 'og:url')
    ogUrl.setAttribute('content', window.location.href)

    const canonical =
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
      document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    canonical.setAttribute('href', window.location.href)
    if (!canonical.parentNode) {
      document.head.appendChild(canonical)
    }

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Osmaniye Sineklik',
      description:
        'Osmaniye ve çevre ilçelerde plise, akordiyon, menteşeli, kapı ve pencere sineklik hizmetleri.',
      areaServed: ['Osmaniye', ...serviceAreas],
      telephone: PHONE_DISPLAY,
      url: window.location.href,
      sameAs: [INSTAGRAM_URL],
      serviceType: [
        'Plise Sineklik',
        'Akordiyon Sineklik',
        'Menteşeli Sineklik',
        'Kapı Sineklik',
        'Pencere Sineklik',
      ],
    }

    let script = document.getElementById('local-business-schema')
    if (!script) {
      script = document.createElement('script')
      script.id = 'local-business-schema'
      script.setAttribute('type', 'application/ld+json')
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(jsonLd)

    const revealElements = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.16, rootMargin: '0px 0px -40px 0px' }
    )

    revealElements.forEach((element, index) => {
      element.style.setProperty('--delay', `${index % 6}`)
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="page-shell">
      <a className="skip-link" href="#icerik">
        İçeriğe geç
      </a>

      <header className="site-header">
        <div className="container nav-row">
          <a className="brand" href="#anasayfa" aria-label="Osmaniye Sineklik anasayfa">
            <img className="brand-logo" src={logo} alt="Osmaniye Sineklik logosu" />
            <span>
              <strong>Osmaniye Sineklik</strong>
              <small>Ölçüye özel yerel çözümler</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Bölümler">
            <a href="#modeller">Modeller</a>
            <a href="#galeri">Galeri</a>
            <a href="#hizmet-bolgeleri">Bölgeler</a>
            <a href="#iletisim">İletişim</a>
          </nav>
        </div>
      </header>

      <main id="icerik">
        <section className="hero-section" id="anasayfa">
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow">Osmaniye plise, akordiyon ve menteşeli sistemler</p>
              <h1>Osmaniye Sineklik çözümlerinde sade, sağlam ve estetik işçilik</h1>
              <p className="hero-text">
                Osmaniye sineklik ihtiyaçlarınız için kapı ve pencereye uygun, ölçüye
                özel uygulamalar hazırlıyoruz. Plise sineklik, akordiyon sineklik ve
                menteşeli sineklik modelleriyle hem konforu hem görünümü ön planda
                tutuyoruz.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href={PHONE_LINK}>
                  <Phone aria-hidden="true" size={18} />
                  <span>Hemen Ara</span>
                </a>
                <a
                  className="button button-secondary"
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    className="social-icon-image"
                    src={instagramIcon}
                    alt=""
                    aria-hidden="true"
                  />
                  <span>Instagram&apos;da İncele</span>
                </a>
              </div>

              <ul className="hero-points" aria-label="Öne çıkan avantajlar">
                <li>Yerinde ölçü ve ihtiyaca uygun model seçimi</li>
                <li>Osmaniye merkez ve ilçelere hızlı geri dönüş</li>
                <li>Günlük kullanımda rahat, temiz ve uzun ömürlü çözümler</li>
              </ul>
            </div>

            <div className="hero-visual reveal">
              <article className="feature-card feature-card-main">
                <img
                  src={photo1}
                  alt="Osmaniye sineklik uygulamasında premium detaylı pencere görünümü"
                  loading="eager"
                />
                <div className="feature-card-copy">
                  <span>Öne Çıkan Uygulama</span>
                  <strong>Plise ve pencere sistemlerinde temiz bitiş</strong>
                </div>
              </article>

              <div className="feature-stack">
                <article className="feature-card compact">
                  <img
                    src={photo2}
                    alt="Osmaniye plise sineklik montajında düzgün ray ve kaset yapısı"
                    loading="lazy"
                  />
                </article>
                <article className="mini-stat">
                  <ShieldCheck aria-hidden="true" size={22} />
                  <strong>Yerel Hizmet</strong>
                  <p>Osmaniye ve yakın ilçelerde keşif, ölçü ve montaj desteği.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="modeller">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">Sineklik Modelleri</p>
              <h2>Kapınıza ve pencerenize uygun Osmaniye sineklik modelleri</h2>
              <p>
                Her alanda aynı sistem iyi sonuç vermez. Bu nedenle kullanım
                yoğunluğuna, açıklık ölçüsüne ve mekanın görünümüne göre en uygun modeli
                birlikte belirliyoruz.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon

                return (
                  <article className="service-card reveal" key={service.title}>
                    <span className="service-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section section-accent" id="neden-biz">
          <div className="container split-layout">
            <div className="section-heading reveal">
              <p className="eyebrow">Neden Bizi Tercih Ediyorlar</p>
              <h2>Osmaniye sineklikçi arayanlar için güven veren uygulama anlayışı</h2>
              <p>
                Amacımız sadece bir ürün takmak değil; uzun süre rahat kullanılacak,
                mekana yakışan ve ölçü hatası yaratmayan bir sonuç teslim etmek.
              </p>
            </div>

            <div className="benefit-list">
              {advantages.map((item) => (
                <article className="benefit-card reveal" key={item}>
                  <span className="benefit-dot" aria-hidden="true"></span>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="galeri">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">Görsel Sunum</p>
              <h2>Gerçek uygulamalardan seçilmiş premium sineklik detayları</h2>
              <p>
                Uygulamalarda temiz montaj, düzgün profil kullanımı ve mekana uyumlu
                bitiş bizim için önemli. Aşağıdaki görseller bu anlayışı yansıtır.
              </p>
            </div>

            <div className="gallery-grid">
              {gallery.map((item, index) => (
                <figure
                  className={`gallery-card reveal ${index === 0 ? 'gallery-card-large' : ''}`}
                  key={item.label}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <figcaption>{item.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-areas" id="hizmet-bolgeleri">
          <div className="container split-layout">
            <div className="section-heading reveal">
              <p className="eyebrow">Hizmet Bölgeleri</p>
              <h2>Osmaniye merkez ve ilçelerine ulaşan yerel sineklik hizmeti</h2>
              <p>
                Keşif, ölçü ve montaj sürecinde yakında olmanın avantajını önemsiyoruz.
                Bu nedenle hizmet verdiğimiz bölgeleri açık şekilde paylaşıyoruz.
              </p>
            </div>

            <div className="area-list">
              {serviceAreas.map((area) => (
                <div className="area-chip reveal" key={area}>
                  {area}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="sss">
          <div className="container">
            <div className="section-heading reveal">
              <p className="eyebrow">Sık Sorulan Sorular</p>
              <h2>Osmaniye sineklik hizmeti hakkında en çok sorulan konular</h2>
              <p>Karar vermeden önce merak edilen temel başlıkları tek yerde topladık.</p>
            </div>

            <div className="faq-list">
              {faqs.map((faq) => (
                <details className="faq-item reveal" key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-contact" id="iletisim">
          <div className="container contact-card reveal">
            <div>
              <p className="eyebrow">İletişim</p>
              <h2>Osmaniye Sineklik için doğrudan ulaşın</h2>
              <p>
                Ev, balkon, mutfak, salon veya iş yeri için uygun modeli birlikte
                belirleyelim. Hızlı bilgi almak için telefonla arayabilir ya da
                Instagram üzerinden yazabilirsiniz.
              </p>
            </div>

            <div className="contact-actions">
              <a className="button button-primary" href={PHONE_LINK}>
                <Phone aria-hidden="true" size={18} />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <a
                className="button button-secondary"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  className="social-icon-image"
                  src={instagramIcon}
                  alt=""
                  aria-hidden="true"
                />
                <span>Instagram Profili</span>
              </a>
              <p className="contact-note">
                Osmaniye plise sineklik, akordiyon sineklik ve menteşeli sineklik
                uygulamaları için yerel iletişim noktası.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-row">
          <div>
            <strong>Osmaniye Sineklik</strong>
            <p>Plise, akordiyon, menteşeli, kapı ve pencere sineklik çözümleri.</p>
          </div>
          <div className="footer-meta">
            <p>© 2026 Osmaniye Sineklik. Tüm hakları saklıdır.</p>
            <p>Siteyi yapan: Mehmet Höke</p>
          </div>
        </div>
      </footer>

      <div className="mobile-cta">
        <a href={PHONE_LINK}>
          <Phone aria-hidden="true" size={18} />
          <span>Hemen Ara</span>
        </a>
      </div>
    </div>
  )
}

function ensureMeta(
  key: 'name' | 'property',
  value = 'description'
): HTMLMetaElement {
  const selector = `meta[${key}="${value}"]`
  const existing = document.head.querySelector<HTMLMetaElement>(selector)
  if (existing) return existing

  const meta = document.createElement('meta')
  meta.setAttribute(key, value)
  document.head.appendChild(meta)
  return meta
}

export default App
