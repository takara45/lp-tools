import { LPTemplate } from './types';

export const LP_TEMPLATES: LPTemplate[] = [
  {
    id: 'ctw-juku',
    name: 'CTW学習塾ランディングページ',
    thumbnail: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=400&auto=format&fit=crop',
    blocks: [
      {
        id: 'header',
        type: 'header',
        className: 'sticky top-0 z-40 bg-white/95 backdrop-blur-sm shadow-sm',
        children: [
          {
            id: 'header-container',
            tag: 'div',
            className: 'flex items-center justify-between max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16',
            children: [
              {
                id: 'header-brand',
                tag: 'div',
                children: [
                  { id: 'header-brand-link', tag: 'a', href: '#', text: 'CTW学習塾', className: 'font-bold text-gray-800 text-lg' }
                ]
              },
              {
                id: 'header-nav',
                tag: 'nav',
                className: 'hidden md:flex items-center gap-1',
                children: [
                  { id: 'nav-1', tag: 'a', href: '#course', text: 'コースについて', className: 'py-2 px-3 font-medium text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors' },
                  { id: 'nav-2', tag: 'a', href: '#about', text: '指導方法', className: 'py-2 px-3 font-medium text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors' },
                  { id: 'nav-3', tag: 'a', href: '#voice', text: '参加者の声', className: 'py-2 px-3 font-medium text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors' },
                  { id: 'nav-4', tag: 'a', href: '#faq', text: 'よくある質問', className: 'py-2 px-3 font-medium text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors' },
                  { id: 'nav-5', tag: 'a', href: '#contact', text: '▶ お問い合わせ', className: 'py-2 px-4 font-medium text-sm bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'main',
        type: 'main',
        children: [
            {
                id: 'hero',
                tag: 'section',
                // FIX: Removed 'type' property which does not exist on LPElement type.
                className: 'relative py-16 md:py-32',
                children: [
                  { id: 'hero-bg-img', tag: 'div', className: 'absolute inset-0 bg-cover bg-center', style: { backgroundImage: "url('https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=2064&auto=format&fit=crop')" }, attributes: { 'aria-hidden': 'true' } },
                  { id: 'hero-bg-gradient', tag: 'div', className: 'absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent', attributes: { 'aria-hidden': 'true' } },
                  {
                    id: 'hero-content',
                    tag: 'div',
                    className: 'relative z-10 flex flex-col items-start justify-center gap-4 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8',
                    children: [
                      { id: 'hero-h1', tag: 'h1', text: '学びの楽しさを、<br>未来の力に。', className: 'font-bold text-4xl md:text-6xl text-gray-800 !leading-tight' },
                      { id: 'hero-p1', tag: 'p', text: '質の高い個別指導で、あなたの成績アップを全力でサポートします。', className: 'text-base md:text-lg text-gray-600 max-w-md' },
                      { id: 'hero-cta', tag: 'a', href: '#contact', text: '▶ 体験授業に申し込む', className: 'py-3 px-6 font-semibold text-lg bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors' },
                      { id: 'hero-p2', tag: 'p', text: '＼ 無料で実際の授業を体験！ ／', className: 'text-base text-gray-600' }
                    ]
                  }
                ]
              },
              {
                id: 'campaign',
                tag: 'section',
                // FIX: Removed 'type' property which does not exist on LPElement type.
                className: 'py-8 md:py-12',
                children: [
                  {
                    id: 'campaign-container',
                    tag: 'div',
                    className: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8',
                    children: [
                      {
                        id: 'campaign-box',
                        tag: 'div',
                        className: 'bg-[#e8fbf1] border-2 border-[#89e3b1] rounded-2xl p-8 flex flex-col items-center justify-center gap-4 text-center',
                        children: [
                          { id: 'campaign-badge', tag: 'span', text: '夏期講習のご案内', className: 'font-bold text-green-800 bg-green-200 px-3 py-1 rounded-full text-sm' },
                          { id: 'campaign-h3', tag: 'h3', text: '夏期講習後に通常コース入塾で<br>初期費用が0円になるキャンペーン実施中！', className: 'font-bold text-xl md:text-2xl text-gray-800 !leading-snug' },
                          { id: 'campaign-p', tag: 'p', text: '夏を制する者は、受験を制す！ 徹底した個別指導で、苦手科目を克服しましょう。', className: 'text-base text-gray-600' },
                          { id: 'campaign-cta', tag: 'a', href: '#', text: '▶ 夏期講習のお申し込みはこちら', className: 'py-3 px-6 font-semibold text-lg bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors' }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                id: 'course',
                tag: 'section',
                // FIX: Removed 'type' property which does not exist on LPElement type.
                className: 'py-8 md:py-16 bg-white',
                attributes: { id: 'course' },
                children: [
                  {
                    id: 'course-title-group',
                    tag: 'div',
                    className: 'flex flex-col items-center justify-center gap-2 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8',
                    children: [
                      { id: 'course-h2', tag: 'h2', text: 'コースについて', className: 'font-bold text-3xl md:text-4xl text-gray-800' },
                      { id: 'course-subtitle', tag: 'p', text: 'COURSE', className: 'text-base text-gray-500 tracking-widest' }
                    ]
                  },
                  {
                    id: 'course-content',
                    tag: 'div',
                    className: 'mt-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-10',
                    children: [
                      {
                        id: 'course-image-wrapper',
                        tag: 'div',
                        className: 'w-full md:w-1/2 flex-shrink-0',
                        children: [
                          { id: 'course-img', tag: 'img', src: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=1932&auto=format&fit=crop', alt: '小学生コース', className: 'rounded-lg object-cover w-full h-auto shadow-md' }
                        ]
                      },
                      {
                        id: 'course-text-wrapper',
                        tag: 'div',
                        className: 'w-full md:w-1/2 flex flex-col gap-4 items-start md:max-w-md',
                        children: [
                          { id: 'course-h3', tag: 'h3', text: '小学生コース', className: 'font-bold text-2xl md:text-3xl text-gray-800' },
                          { id: 'course-p1', tag: 'p', text: 'ダミーテキストダミーテキストダミーテキストダミーテキストダミーテキスト。ダミーテキストダミーテキストダミーテキストダミーテキスト。', className: 'text-base text-gray-600' },
                          { id: 'course-p2', tag: 'p', text: 'ダミーテキストダミーテキストダミーテキストダミーテキスト。ダミーテキストダミーテキストダミーテキスト。', className: 'text-base text-gray-600' },
                          { id: 'course-badge', tag: 'span', text: '対象：中学受験向け', className: 'font-bold text-sm text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full' }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                id: 'about',
                tag: 'section',
                // FIX: Removed 'type' property which does not exist on LPElement type.
                className: 'py-8 md:py-16 bg-[#1bbd7a] text-white',
                attributes: { id: 'about' },
                children: [
                  {
                    id: 'about-title-group',
                    tag: 'div',
                    className: 'flex flex-col items-center justify-center gap-4 text-center max-w-3xl mx-auto px-4 sm:px-6 lg:px-8',
                    children: [
                      { id: 'about-h2', tag: 'h2', text: 'CTW学習塾とは', className: 'font-bold text-3xl md:text-4xl' },
                      { id: 'about-subtitle', tag: 'p', text: 'ABOUT US', className: 'text-base text-gray-200 tracking-widest' },
                      { id: 'about-p', tag: 'p', text: 'CTW学習塾では、個人の特性に対応して、グループ学習と個別学習を選べるようになっています。', className: 'text-base text-gray-100' }
                    ]
                  },
                  {
                    id: 'about-content',
                    tag: 'div',
                    className: 'mt-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-start justify-center gap-6',
                    children: [
                      {
                        id: 'about-group',
                        tag: 'div',
                        className: 'flex flex-col gap-4 w-full md:w-1/2 p-4 md:max-w-sm',
                        children: [
                          { id: 'about-group-h3', tag: 'h3', text: 'グループ学習', className: 'font-bold text-2xl' },
                          { id: 'about-group-img', tag: 'img', src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1887&auto=format&fit=crop', alt: 'グループ学習', className: 'rounded-lg object-cover w-full h-auto' },
                          { id: 'about-group-p', tag: 'p', text: 'クラスメイトと切磋琢磨しながら基礎学力を伸ばすコース。', className: 'text-base text-gray-100' }
                        ]
                      },
                      {
                        id: 'about-individual',
                        tag: 'div',
                        className: 'flex flex-col gap-4 w-full md:w-1/2 p-4 md:max-w-sm',
                        children: [
                          { id: 'about-individual-h3', tag: 'h3', text: '個別指導', className: 'font-bold text-2xl' },
                          { id: 'about-individual-img', tag: 'img', src: 'https://images.unsplash.com/photo-1518085250887-2f903c200fee?q=80&w=1930&auto=format&fit=crop', alt: '個別指導', className: 'rounded-lg object-cover w-full h-auto' },
                          { id: 'about-individual-p', tag: 'p', text: '一人ひとりの課題に合わせたオーダーメイド指導で短期間の成果を目指します。', className: 'text-base text-gray-100' }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                id: 'voice',
                tag: 'section',
                // FIX: Removed 'type' property which does not exist on LPElement type.
                className: 'py-8 md:py-16 bg-green-50',
                attributes: { id: 'voice' },
                children: [
                  {
                    id: 'voice-title-group',
                    tag: 'div',
                    className: 'flex flex-col items-center justify-center gap-2 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8',
                    children: [
                      { id: 'voice-h2', tag: 'h2', text: 'CTW学習塾 参加者の声', className: 'font-bold text-3xl md:text-4xl text-gray-800' },
                      { id: 'voice-subtitle', tag: 'p', text: 'VOICE', className: 'text-base text-gray-500 tracking-widest' }
                    ]
                  },
                  {
                    id: 'voice-content',
                    tag: 'div',
                    className: 'mt-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-8',
                    children: [
                      {
                        id: 'voice-avatar-wrapper',
                        tag: 'div',
                        className: 'w-full md:w-1/3 flex-shrink-0 text-center md:text-left',
                        children: [
                          { id: 'voice-img', tag: 'img', src: 'https://placehold.co/220x220/e2e8f0/4a5568?text=AVATAR', alt: 'アバター', className: 'rounded-full object-cover w-48 h-48 mx-auto shadow-md' }
                        ]
                      },
                      {
                        id: 'voice-text-wrapper',
                        tag: 'div',
                        className: 'w-full md:w-2/3 flex flex-col gap-4 items-start md:max-w-lg',
                        children: [
                          { id: 'voice-h3', tag: 'h3', text: 'わからないことがあるとき、わかるまで根気強く教えてくれました。', className: 'font-bold text-xl md:text-2xl text-gray-800' },
                          { id: 'voice-p', tag: 'p', text: 'ダミーテキストダミーテキストダミーテキストダミーテキストダミーテキスト。ダミーテキストダミーテキストダミーテキストダミーテキスト。', className: 'text-base text-gray-600' }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                id: 'faq',
                tag: 'section',
                // FIX: Removed 'type' property which does not exist on LPElement type.
                className: 'py-8 md:py-16 bg-white',
                attributes: { id: 'faq' },
                children: [
                  {
                    id: 'faq-title-group',
                    tag: 'div',
                    className: 'flex flex-col items-center justify-center gap-2 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8',
                    children: [
                      { id: 'faq-h2', tag: 'h2', text: 'よくある質問', className: 'font-bold text-3xl md:text-4xl text-gray-800' },
                      { id: 'faq-subtitle', tag: 'p', text: 'FAQ', className: 'text-base text-gray-500 tracking-widest' }
                    ]
                  },
                  {
                    id: 'faq-list',
                    tag: 'div',
                    className: 'mt-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8',
                    children: [
                      {
                        id: 'faq-item-1',
                        tag: 'div',
                        className: 'border-b pb-4',
                        children: [
                          { id: 'faq-q1', tag: 'p', text: 'Q. グループ学習の人数はどれぐらいですか？', className: 'font-bold text-lg text-gray-800' },
                          { id: 'faq-a1', tag: 'p', text: 'A. 1クラス8〜12名を基本としています。生徒一人ひとりに目が届く最適規模です。', className: 'mt-2 text-base text-gray-600' }
                        ]
                      },
                      {
                        id: 'faq-item-2',
                        tag: 'div',
                        className: 'border-b pb-4',
                        children: [
                          { id: 'faq-q2', tag: 'p', text: 'Q. 無料体験はありますか？', className: 'font-bold text-lg text-gray-800' },
                          { id: 'faq-a2', tag: 'p', text: 'A. はい、随時受付中です。お気軽にお問い合わせください。', className: 'mt-2 text-base text-gray-600' }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                id: 'contact',
                tag: 'section',
                // FIX: Removed 'type' property which does not exist on LPElement type.
                className: 'py-8 md:py-16 bg-green-500 text-white',
                attributes: { id: 'contact' },
                children: [
                  {
                    id: 'contact-title-group',
                    tag: 'div',
                    className: 'flex flex-col items-center justify-center gap-2 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8',
                    children: [
                      { id: 'contact-h2', tag: 'h2', text: '各種お問い合わせ', className: 'font-bold text-3xl md:text-4xl' },
                      { id: 'contact-subtitle', tag: 'p', text: 'CONTACT', className: 'text-base text-gray-200 tracking-widest' }
                    ]
                  },
                  {
                    id: 'contact-content',
                    tag: 'div',
                    className: 'mt-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-6',
                    children: [
                      {
                        id: 'contact-phone',
                        tag: 'div',
                        className: 'flex flex-col gap-4 w-full md:w-1/2 p-4 text-center bg-white/10 rounded-lg',
                        children: [
                          { id: 'contact-phone-h3', tag: 'h3', text: 'お電話でのお問い合わせはこちら', className: 'font-bold text-xl' },
                          { id: 'contact-phone-p', tag: 'p', text: '📞 0123-45-6789', className: 'font-bold text-3xl' }
                        ]
                      },
                      {
                        id: 'contact-email',
                        tag: 'div',
                        className: 'flex flex-col gap-4 w-full md:w-1/2 p-4 text-center bg-white/10 rounded-lg',
                        children: [
                          { id: 'contact-email-h3', tag: 'h3', text: 'メールでのお問い合わせはこちら', className: 'font-bold text-xl' },
                          { id: 'contact-email-cta', tag: 'a', href: '#', text: '✉ お問い合わせフォーム', className: 'inline-block py-3 px-6 font-semibold text-lg bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors' }
                        ]
                      }
                    ]
                  }
                ]
              }
        ]
      },
      {
        id: 'footer',
        type: 'footer',
        className: 'py-8 md:py-12 bg-gray-200',
        children: [
          {
            id: 'footer-content',
            tag: 'div',
            className: 'flex flex-col items-center justify-center gap-4 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8',
            children: [
              { id: 'footer-h3', tag: 'h3', text: 'CTW学習塾', className: 'font-bold text-xl text-gray-800' },
              { id: 'footer-p1', tag: 'p', text: 'トップ｜コースについて｜指導方法｜参加者の声｜よくある質問｜会社概要', className: 'text-sm text-gray-600' },
              { id: 'footer-p2', tag: 'p', text: '© Catch the Web.', className: 'text-sm text-gray-500' }
            ]
          }
        ]
      }
    ]
  }
];