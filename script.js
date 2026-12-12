(() => {
  'use strict';

  const GOOGLE_COLORS = ['#4285F4', '#EA4335', '#FBBC04', '#34A853'];

  /* ========================================================================
     Bilingual Dictionary (EN / VN) — 7 Sections
     ======================================================================== */
  const I18N = {
    en: {
      pageTitle: 'Clara Nguyen (Ngoc Tram) — Applied AI & Creative Developer',
      'brand.name': 'Ngoc Tram',
      'brand.role': 'Clara Nguyen',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.toolbox': 'Toolbox',
      'nav.background': 'Background',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',

      'hero.greeting': 'Hello, World!',
      'hero.intro': "Hi, I'm",
      'hero.name': 'Clara Nguyen',
      'hero.alias': '(Ngoc Tram)',
      'hero.role': 'Applied AI & Creative Developer',
      'hero.subtitle': 'Exploring AI and creative technology<br />to turn ideas into real-world products.',
      'hero.chip1': 'AI & ML',
      'hero.chip2': 'Game Dev',
      'hero.chip3': 'Web & App',
      'hero.chip4': 'Simulation',
      'hero.ctaPrimary': 'View projects',
      'hero.ctaSecondary': 'Contact',
      'hero.scrollCue': 'Scroll to explore',

      'about.eyebrow': '{ About Me }',
      'about.title': 'A little about me.',
      'about.p1': `I'm <strong>Clara Nguyen (Ngoc Tram)</strong>, with a background in Machine Learning &amp; Applications at <strong>HUTECH University</strong>.`,
      'about.p2': "I've worked on computer vision, medical AI, game development and UAV simulation. I'm interested in integrating AI into practical software applications.",
      'about.p3': 'I also create educational tech content on YouTube through <strong>Girl Kỹ Thuật</strong>.',
      'about.hobbiesTitle': 'Outside of work, you can find me...',
      'about.h1': 'Working at cafés',
      'about.h2': 'At the gym',
      'about.h3': 'VALORANT Bronze lobby',
      'about.h4': 'Creating content',
      'about.h5': 'Photos in green spaces',
      'about.h6': 'Phuong Nam Bookstore',

      'skills.eyebrowLeft': '< Core Capabilities >',
      'skills.titleLeft': 'Skills & Specializations',
      'skills.lead': 'Connecting Applied AI research, software engineering, real-time simulations, and technical storytelling.',
      'skills.coreLabel': 'CORE SKILLS',
      'skills.c1Title': 'AI & Machine Learning',
      'skills.c1s1': 'Computer Vision',
      'skills.c1s2': 'Deep Learning',
      'skills.c1s3': 'Data Preparation',
      'skills.c1s4': 'Model Training & Evaluation',
      'skills.c1s5': 'AI Integration',
      'skills.c2Title': 'Software Engineering',
      'skills.c2s1': 'Web & App Development',
      'skills.c2s2': 'API Integration',
      'skills.c2s3': 'System Integration',
      'skills.c2s4': 'Debugging & Testing',
      'skills.c2s5': 'Application Deployment',
      'skills.c3Title': 'Game & Simulation',
      'skills.c3s1': 'Game Development',
      'skills.c3s2': 'Real-time Simulation',
      'skills.c3s3': 'Flight Control Systems',
      'skills.c3s4': 'Interactive UI / HUD',
      'skills.c3s5': 'Performance Optimization',
      'skills.c4Title': 'Prototyping & Communication',
      'skills.c4s1': 'FPV & Robotics Prototyping',
      'skills.c4s2': 'Technical Storytelling',
      'skills.c4s3': 'Content Creation',
      'skills.c4s4': 'Public Speaking',
      'skills.c4s5': 'Event Moderation',

      'toolbox.eyebrow': '[ Engineering Toolbox ]',
      'toolbox.title': 'My Engineering Toolbox',
      'toolbox.sub': 'Applied AI stacks, software tools, simulation engines, and creator workflows I use every day.',
      'toolbox.fAll': 'All (25)',
      'toolbox.fAi': 'Applied AI',
      'toolbox.fDev': 'Dev & Cloud',
      'toolbox.fGame': 'Game & HW',
      'toolbox.fCreator': 'Creator',

      'bg.eyebrow': '{ Background }',
      'bg.title': 'Education & Experience',
      'bg.eduLabel': 'EDUCATION',
      'bg.gpaBadge': 'GPA 3.4 / 4.0',
      'bg.eduSchool': 'HUTECH University',
      'bg.eduMajor': 'Machine Learning & Applications',
      'bg.eduMeta': 'Ho Chi Minh City, Vietnam · Graduation GPA: 3.4 / 4.0',
      'bg.eduFocusLabel': 'Academic focus',
      'bg.expLabel': 'EXPERIENCE',
      'bg.expPeriod': '2026 — Present',
      'bg.expRole': 'UAV Simulation Development',
      'bg.expMeta': '2026 — Present · Ho Chi Minh City, Vietnam',
      'bg.expAreasLabel': 'Areas of work',

      'ach.eyebrow': '{ Achievements }',
      'ach.title': 'Beyond the classroom.',
      'ach.a1Title': 'Outstanding Student',
      'ach.a1Sub': 'Sinh viên tiêu biểu',
      'ach.a2Sub': 'Technology Competition',
      'ach.a3Sub': 'Student Competition',
      'ach.a4Sub': 'Technical Competition',
      'ach.a5Title': 'Founder — Game Development Club',
      'ach.a5Sub': 'HUTECH Faculty of IT',
      'ach.a5Year': 'Community',
      'ach.a6Sub': 'Professional Development',

      'projects.eyebrow': '< Featured Work >',
      'projects.title': 'Selected Projects',
      'projects.tabAll': 'All',
      'projects.explore': 'Explore',
      'projects.showMore': 'Show More Projects',
      'projects.showLess': 'Show Less',
      'projects.badgeSuffix': 'Project',

      'contact.eyebrow': '[ Say Hello ]',
      'contact.title': "Let's connect!",
      'contact.lead': 'Open to career opportunities, collaborations and conversations about technology.',
      'contact.mapBadge': 'Ho Chi Minh City, Vietnam',
      'contact.cardTitle': 'Drop me a message.',
      'contact.phName': 'Your name',
      'contact.phEmail': 'Email',
      'contact.phSubject': 'Subject',
      'contact.phMessage': 'Your message...',
      'contact.sendBtn': 'Open email draft',

      'footer.copy': 'Designed & built by Clara Nguyen © 2026',
      'footer.inspired': 'Design inspired by Google DevFest & Neo-brutalism.',
      'footer.disclaimer': 'An independent personal portfolio, not affiliated with Google.',
      'modal.close': 'Close Preview',

      toastStickers: 'Stickers popped! Try dragging them around the board.',
      toastCopied: (val) => `Copied "${val}" to clipboard`,
      toastContactFallback: (val) => `Contact: ${val}`,
      toastFormMissing: 'Please fill in your name, email, subject, and message.',
      toastFormInvalidEmail: 'Please enter a valid email address.',
      toastLang: 'Switched to English (EN)',
      toastDark: 'Dark mode enabled',
      toastLight: 'Light mode enabled',
      ariaToDark: 'Switch to dark mode',
      ariaToLight: 'Switch to light mode'
    },

    vi: {
      pageTitle: 'Ngọc Trâm (Clara Nguyen) — Applied AI & Creative Developer',
      'brand.name': 'Ngọc Trâm',
      'brand.role': 'Clara Nguyen',
      'nav.home': 'Trang chủ',
      'nav.about': 'Giới thiệu',
      'nav.skills': 'Kỹ năng',
      'nav.toolbox': 'Toolbox',
      'nav.background': 'Hành trình',
      'nav.projects': 'Dự án',
      'nav.contact': 'Liên hệ',

      'hero.greeting': 'Hello, World!',
      'hero.intro': 'Xin chào, mình là',
      'hero.name': 'Ngọc Trâm',
      'hero.alias': '(Clara Nguyen)',
      'hero.role': 'Applied AI & Creative Developer',
      'hero.subtitle': 'Kết nối AI và công nghệ sáng tạo<br />để biến ý tưởng thành sản phẩm.',
      'hero.chip1': 'AI & ML',
      'hero.chip2': 'Game Dev',
      'hero.chip3': 'Web & App',
      'hero.chip4': 'Simulation',
      'hero.ctaPrimary': 'Xem dự án',
      'hero.ctaSecondary': 'Liên hệ',
      'hero.scrollCue': 'Lướt để khám phá',

      'about.eyebrow': '{ Về Mình }',
      'about.title': 'Một chút về mình.',
      'about.p1': `Mình là <strong>Ngọc Trâm (Clara Nguyen)</strong>, xuất phát từ ngành Học máy &amp; Ứng dụng tại <strong>Đại học HUTECH</strong>.`,
      'about.p2': 'Mình từng làm việc với thị giác máy tính, AI y tế, phát triển game và mô phỏng UAV. Mình đặc biệt hứng thú với việc đưa AI vào các ứng dụng phần mềm thực tế.',
      'about.p3': 'Mình cũng sáng tạo nội dung công nghệ &amp; giáo dục trên YouTube qua kênh <strong>Girl Kỹ Thuật</strong>.',
      'about.hobbiesTitle': 'Ngoài giờ làm việc, bạn có thể bắt gặp mình...',
      'about.h1': 'Làm việc ở quán cà phê',
      'about.h2': 'Tập luyện ở phòng gym',
      'about.h3': 'Lobby Đồng VALORANT',
      'about.h4': 'Sáng tạo nội dung',
      'about.h5': 'Chụp ảnh không gian xanh',
      'about.h6': 'Nhà sách Phương Nam',

      'skills.eyebrowLeft': '< Năng Lực Cốt Lõi >',
      'skills.titleLeft': 'Kỹ năng & Chuyên môn',
      'skills.lead': 'Kết nối nghiên cứu AI ứng dụng, kỹ thuật phần mềm, mô phỏng thời gian thực và truyền đạt công nghệ.',
      'skills.coreLabel': 'KỸ NĂNG CỐT LÕI',
      'skills.c1Title': 'AI & Machine Learning',
      'skills.c1s1': 'Thị giác máy tính (Computer Vision)',
      'skills.c1s2': 'Học sâu (Deep Learning)',
      'skills.c1s3': 'Chuẩn bị & Xử lý dữ liệu',
      'skills.c1s4': 'Huấn luyện & Đánh giá mô hình',
      'skills.c1s5': 'Tích hợp AI vào ứng dụng',
      'skills.c2Title': 'Kỹ thuật Phần mềm',
      'skills.c2s1': 'Phát triển Web & App',
      'skills.c2s2': 'Tích hợp API',
      'skills.c2s3': 'Tích hợp Hệ thống',
      'skills.c2s4': 'Gỡ lỗi & Kiểm thử',
      'skills.c2s5': 'Triển khai Ứng dụng',
      'skills.c3Title': 'Game & Mô phỏng',
      'skills.c3s1': 'Phát triển Game',
      'skills.c3s2': 'Mô phỏng Thời gian thực',
      'skills.c3s3': 'Hệ thống Điều khiển bay (UAV)',
      'skills.c3s4': 'Giao diện Tương tác UI / HUD',
      'skills.c3s5': 'Tối ưu hóa Hiệu năng',
      'skills.c4Title': 'Nguyên mẫu & Truyền thông',
      'skills.c4s1': 'Tạo mẫu FPV & Robotics',
      'skills.c4s2': 'Kể chuyện Kỹ thuật',
      'skills.c4s3': 'Sáng tạo Nội dung',
      'skills.c4s4': 'Thuyết trình trước công chúng',
      'skills.c4s5': 'Điều phối Sự kiện công nghệ',

      'toolbox.eyebrow': '[ Bộ Công Cụ Kỹ Thuật ]',
      'toolbox.title': 'My Engineering Toolbox',
      'toolbox.sub': 'Hệ công cụ AI ứng dụng, phát triển phần mềm, mô phỏng và sáng tạo nội dung mình sử dụng hằng ngày.',
      'toolbox.fAll': 'Tất cả (25)',
      'toolbox.fAi': 'AI Ứng dụng',
      'toolbox.fDev': 'Dev & Cloud',
      'toolbox.fGame': 'Game & Phần cứng',
      'toolbox.fCreator': 'Sáng tạo',

      'bg.eyebrow': '{ Hành Trình }',
      'bg.title': 'Học vấn & Kinh nghiệm',
      'bg.eduLabel': 'HỌC VẤN',
      'bg.gpaBadge': 'GPA 3.4 / 4.0',
      'bg.eduSchool': 'Đại học HUTECH',
      'bg.eduMajor': 'Học máy & Ứng dụng',
      'bg.eduMeta': 'TP. Hồ Chí Minh, Việt Nam · GPA tốt nghiệp: 3.4 / 4.0',
      'bg.eduFocusLabel': 'Trọng tâm học thuật',
      'bg.expLabel': 'KINH NGHIỆM',
      'bg.expPeriod': '2026 — Hiện tại',
      'bg.expRole': 'Phát triển Mô phỏng UAV',
      'bg.expMeta': '2026 — Hiện tại · TP. Hồ Chí Minh, Việt Nam',
      'bg.expAreasLabel': 'Lĩnh vực công việc',

      'ach.eyebrow': '{ Thành Tích }',
      'ach.title': 'Vượt khỏi giảng đường.',
      'ach.a1Title': 'Sinh viên Tiêu biểu',
      'ach.a1Sub': 'Outstanding Student',
      'ach.a2Sub': 'Cuộc thi Công nghệ',
      'ach.a3Sub': 'Cuộc thi Sinh viên',
      'ach.a4Sub': 'Cuộc thi Kỹ thuật',
      'ach.a5Title': 'Founder — CLB Game Development',
      'ach.a5Sub': 'Khoa CNTT — ĐH HUTECH',
      'ach.a5Year': 'Cộng đồng',
      'ach.a6Sub': 'Phát triển Chuyên môn',

      'projects.eyebrow': '< Dự Án Nổi Bật >',
      'projects.title': 'Dự án tiêu biểu',
      'projects.tabAll': 'Tất cả',
      'projects.explore': 'Xem chi tiết',
      'projects.showMore': 'Xem thêm dự án',
      'projects.showLess': 'Thu gọn',
      'projects.badgeSuffix': 'Dự án',

      'contact.eyebrow': '[ Kết Nối ]',
      'contact.title': 'Cùng kết nối nhé!',
      'contact.lead': 'Sẵn sàng đón nhận cơ hội nghề nghiệp, hợp tác dự án và những cuộc trò chuyện thú vị về công nghệ.',
      'contact.mapBadge': 'TP. Hồ Chí Minh, Việt Nam',
      'contact.cardTitle': 'Gửi tin nhắn cho mình.',
      'contact.phName': 'Tên của bạn',
      'contact.phEmail': 'Email',
      'contact.phSubject': 'Chủ đề',
      'contact.phMessage': 'Nội dung tin nhắn...',
      'contact.sendBtn': 'Mở bản nháp email',

      'footer.copy': 'Thiết kế & lập trình bởi Clara Nguyen (Ngọc Trâm) © 2026',
      'footer.inspired': 'Lấy cảm hứng thiết kế từ Google DevFest & phong cách Neo-brutalism.',
      'footer.disclaimer': 'Portfolio cá nhân độc lập, không trực thuộc hay liên kết với Google.',
      'modal.close': 'Đóng xem trước',

      toastStickers: 'Đã tung sticker! Thử kéo thả chúng quanh bảng nhé.',
      toastCopied: (val) => `Đã sao chép "${val}"`,
      toastContactFallback: (val) => `Liên hệ: ${val}`,
      toastFormMissing: 'Vui lòng điền tên, email, tiêu đề và nội dung tin nhắn.',
      toastFormInvalidEmail: 'Vui lòng nhập địa chỉ email hợp lệ.',
      toastLang: 'Đã chuyển sang Tiếng Việt (VN)',
      toastDark: 'Đã bật chế độ Tối',
      toastLight: 'Đã bật chế độ Sáng',
      ariaToDark: 'Chuyển sang chế độ tối',
      ariaToLight: 'Chuyển sang chế độ sáng'
    }
  };

  /* ========================================================================
     25-Tool Engineering Toolbox (Antigravity, Google AI, Applied AI & More)
     ======================================================================== */
  const TOOLBOX_ITEMS = [
    // Applied AI (11 tools)
    {
      name: 'Antigravity',
      cat: 'ai',
      accent: '#4285F4',
      svg: `<svg viewBox="0 0 36 36" width="34" height="34" fill="none">
        <defs>
          <linearGradient id="agGrad" x1="5" y1="30" x2="31" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#4285F4"/>
            <stop offset="38%" stop-color="#EA4335"/>
            <stop offset="72%" stop-color="#FBBC04"/>
            <stop offset="100%" stop-color="#34A853"/>
          </linearGradient>
        </defs>
        <path d="M8 28.5 C12.5 16 15.2 7.5 18 7.5 C20.8 7.5 23.5 16 28 28.5" stroke="url(#agGrad)" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M12.5 21.5 C15.2 19.2 20.8 19.2 23.5 21.5" stroke="url(#agGrad)" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="18" cy="7.5" r="2.6" fill="#4285F4"/>
      </svg>`
    },
    {
      name: 'Google AI',
      cat: 'ai',
      accent: '#4285F4',
      svg: `<svg viewBox="0 0 36 36" width="34" height="34" fill="none">
        <defs>
          <linearGradient id="gaiGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#4285F4"/>
            <stop offset="45%" stop-color="#9B72CB"/>
            <stop offset="80%" stop-color="#EA4335"/>
            <stop offset="100%" stop-color="#FBBC04"/>
          </linearGradient>
        </defs>
        <path d="M18 3 C19.8 12.2 23.8 16.2 33 18 C23.8 19.8 19.8 23.8 18 33 C16.2 23.8 12.2 19.8 3 18 C12.2 16.2 16.2 12.2 18 3 Z" fill="url(#gaiGrad)"/>
      </svg>`
    },
    {
      name: 'PyTorch',
      cat: 'ai',
      accent: '#EE4C2C',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <path d="M25.6 11.4 A10.5 10.5 0 1 1 10.6 11.4 L18 4" stroke="#EE4C2C" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="23.5" cy="9.2" r="2.2" fill="#EE4C2C"/>
      </svg>`
    },
    {
      name: 'TensorFlow',
      cat: 'ai',
      accent: '#FF6F00',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <polygon points="18,4 30,11 30,16 22,11.5 22,17.5 27,20.2 27,24.8 22,22 22,31 18,33.2" fill="#FF6F00"/>
        <polygon points="18,4 6,11 6,16 14,11.5 14,31 18,33.2" fill="#FFA000"/>
      </svg>`
    },
    {
      name: 'OpenCV',
      cat: 'ai',
      accent: '#4285F4',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <path d="M18 6.5 A5.5 5.5 0 1 1 13.8 15.6" stroke="#EA4335" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M10.2 19.2 A5.5 5.5 0 1 0 15.8 26.8" stroke="#34A853" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M25.8 19.2 A5.5 5.5 0 1 1 20.2 26.8" stroke="#4285F4" stroke-width="3.4" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'Hugging Face',
      cat: 'ai',
      accent: '#FBBC04',
      svg: `<svg viewBox="0 0 36 36" width="34" height="34" fill="none">
        <circle cx="18" cy="18" r="12" fill="#FFD21E" stroke="#202124" stroke-width="1.5"/>
        <circle cx="13.8" cy="15.5" r="1.7" fill="#202124"/>
        <circle cx="22.2" cy="15.5" r="1.7" fill="#202124"/>
        <path d="M13 20.5 Q18 24.5 23 20.5" stroke="#202124" stroke-width="1.8" stroke-linecap="round" fill="none"/>
        <circle cx="10.5" cy="18.5" r="2" fill="#FF9E6D" opacity="0.7"/>
        <circle cx="25.5" cy="18.5" r="2" fill="#FF9E6D" opacity="0.7"/>
        <path d="M7.5 25 C9 22 12 22 13 25 C14 28 10 29 7.5 25 Z" fill="#FFAC33" stroke="#202124" stroke-width="1.2"/>
        <path d="M28.5 25 C27 22 24 22 23 25 C22 28 26 29 28.5 25 Z" fill="#FFAC33" stroke="#202124" stroke-width="1.2"/>
      </svg>`
    },
    {
      name: 'Google Colab',
      cat: 'ai',
      accent: '#F9AB00',
      svg: `<svg viewBox="0 0 36 36" width="34" height="34" fill="none">
        <path d="M15.8 11.5 A6.8 6.8 0 1 0 15.8 24.5" stroke="#F9AB00" stroke-width="4" stroke-linecap="round"/>
        <path d="M20.2 11.5 A6.8 6.8 0 1 1 20.2 24.5" stroke="#E8710A" stroke-width="4" stroke-linecap="round"/>
        <path d="M13 18 H23" stroke="#F9AB00" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>
      </svg>`
    },
    {
      name: 'YOLO',
      cat: 'ai',
      accent: '#1A73E8',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <path d="M7 13 V8 H12 M24 8 H29 V13 M29 23 V28 H24 M12 28 H7 V23" stroke="#1A73E8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="18" cy="18" r="5" fill="#4285F4" fill-opacity="0.2" stroke="#1A73E8" stroke-width="2.2"/>
        <circle cx="18" cy="18" r="2" fill="#EA4335"/>
      </svg>`
    },
    {
      name: 'LangChain',
      cat: 'ai',
      accent: '#10B981',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <rect x="6" y="13" width="12" height="10" rx="5" stroke="#0F766E" stroke-width="2.8"/>
        <rect x="18" y="13" width="12" height="10" rx="5" stroke="#10B981" stroke-width="2.8"/>
        <line x1="15" y1="18" x2="21" y2="18" stroke="#34D399" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'FastAPI',
      cat: 'ai',
      accent: '#009688',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <circle cx="18" cy="18" r="12.5" fill="#009688"/>
        <path d="M19.5 9.5 L12.5 19 H17.8 L16.2 26.5 L23.5 17 H18.2 Z" fill="#FFFFFF"/>
      </svg>`
    },
    {
      name: 'Codex',
      cat: 'ai',
      accent: '#202124',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="18" cy="12" r="5.5"/>
        <circle cx="23.2" cy="15" r="5.5"/>
        <circle cx="23.2" cy="21" r="5.5"/>
        <circle cx="18" cy="24" r="5.5"/>
        <circle cx="12.8" cy="21" r="5.5"/>
        <circle cx="12.8" cy="15" r="5.5"/>
      </svg>`
    },
    // Dev & Cloud (6 tools)
    {
      name: 'GitHub',
      cat: 'dev',
      accent: '#202124',
      svg: `<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
        <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10Z"/>
      </svg>`
    },
    {
      name: 'VS Code',
      cat: 'dev',
      accent: '#007ACC',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <path d="M25.5 6.5 L10 21.5 L7.2 19.6 L11.8 18 L7.2 16.4 L10 14.5 L25.5 29.5 L29.5 27.6 V8.4 Z" fill="#007ACC"/>
        <path d="M25.5 6.5 V29.5 L29.5 27.6 V8.4 Z" fill="#1F9CF0"/>
        <path d="M10 14.5 L25.5 29.5 V23.5 L15 18 L25.5 12.5 V6.5 L10 21.5" fill="#0065A9" opacity="0.5"/>
      </svg>`
    },
    {
      name: 'Docker',
      cat: 'dev',
      accent: '#2496ED',
      svg: `<svg viewBox="0 0 36 36" width="34" height="34" fill="none">
        <rect x="9" y="14" width="3.5" height="3.2" rx="0.6" fill="#2496ED"/>
        <rect x="13.5" y="14" width="3.5" height="3.2" rx="0.6" fill="#2496ED"/>
        <rect x="18" y="14" width="3.5" height="3.2" rx="0.6" fill="#2496ED"/>
        <rect x="13.5" y="10" width="3.5" height="3.2" rx="0.6" fill="#2496ED"/>
        <rect x="18" y="10" width="3.5" height="3.2" rx="0.6" fill="#2496ED"/>
        <path d="M6 19.2 H25.8 C27.2 17.5 29.5 17 31 18 C30.5 20 29.2 21.2 27.8 21.6 C26.2 26 21.5 28 15.5 28 C9.8 28 6.2 24.5 6 19.2 Z" fill="#0DB7ED"/>
        <circle cx="22.8" cy="22.2" r="1.1" fill="#FFFFFF"/>
      </svg>`
    },
    {
      name: 'Figma',
      cat: 'dev',
      accent: '#A259FF',
      svg: `<svg viewBox="0 0 36 36" width="30" height="30" fill="none">
        <path d="M14 6 H18 V14 H14 A4 4 0 0 1 14 6 Z" fill="#F24E1E"/>
        <path d="M18 6 H22 A4 4 0 0 1 22 14 H18 V6 Z" fill="#FF7262"/>
        <path d="M14 14 H18 V22 H14 A4 4 0 0 1 14 14 Z" fill="#A259FF"/>
        <circle cx="22" cy="18" r="4" fill="#1ABCFE"/>
        <path d="M14 22 H18 V26 A4 4 0 1 1 14 22 Z" fill="#0ACF83"/>
      </svg>`
    },
    {
      name: 'Postman',
      cat: 'dev',
      accent: '#FF6C37',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <circle cx="18" cy="18" r="12.5" fill="#FF6C37"/>
        <path d="M13 21.5 L23 13.5 L19.5 23 L17.5 19.5 L13 21.5 Z" fill="#FFFFFF"/>
        <line x1="21.8" y1="14.5" x2="17.5" y2="19.5" stroke="#FF6C37" stroke-width="1.4"/>
      </svg>`
    },
    {
      name: 'Supabase',
      cat: 'dev',
      accent: '#3ECF8E',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <circle cx="18" cy="18" r="12.5" fill="#1C1C1C"/>
        <path d="M19.2 9.5 L11.5 19.2 H18 L16.8 26.5 L24.5 16.8 H18 Z" fill="#3ECF8E"/>
      </svg>`
    },
    // Game & Hardware (4 tools)
    {
      name: 'Unity',
      cat: 'game',
      accent: '#5F6368',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="18,6 28,12 28,24 18,30 8,24 8,12"/>
        <line x1="18" y1="6" x2="18" y2="18"/>
        <line x1="28" y1="24" x2="18" y2="18"/>
        <line x1="8" y1="24" x2="18" y2="18"/>
      </svg>`
    },
    {
      name: 'Blender',
      cat: 'game',
      accent: '#EA7600',
      svg: `<svg viewBox="0 0 36 36" width="34" height="34" fill="none">
        <path d="M10 14 H20 M7.5 21.5 L15.5 16.5 M14 10 L21 15" stroke="#EA7600" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="21.5" cy="20.5" r="7" stroke="#EA7600" stroke-width="3.2" fill="#FFFFFF"/>
        <circle cx="21.5" cy="20.5" r="3.4" fill="#265787"/>
      </svg>`
    },
    {
      name: 'Arduino',
      cat: 'game',
      accent: '#00979D',
      svg: `<svg viewBox="0 0 36 36" width="34" height="34" fill="none">
        <circle cx="18" cy="18" r="12.5" fill="#00979D"/>
        <path d="M12.5 14.5 C9.8 14.5 9.8 21.5 12.5 21.5 C15.2 21.5 17 18 18 18 C19 18 20.8 14.5 23.5 14.5 C26.2 14.5 26.2 21.5 23.5 21.5 C20.8 21.5 19 18 18 18 C17 18 15.2 14.5 12.5 14.5 Z" stroke="#FFFFFF" stroke-width="2.2"/>
        <line x1="11.2" y1="18" x2="14.2" y2="18" stroke="#FFFFFF" stroke-width="1.6"/>
        <line x1="21.8" y1="18" x2="24.8" y2="18" stroke="#FFFFFF" stroke-width="1.6"/>
        <line x1="23.3" y1="16.5" x2="23.3" y2="19.5" stroke="#FFFFFF" stroke-width="1.6"/>
      </svg>`
    },
    {
      name: 'Raspberry Pi',
      cat: 'game',
      accent: '#C51A4A',
      svg: `<svg viewBox="0 0 36 36" width="34" height="34" fill="none">
        <path d="M18 11 C15 7.5 11.5 8 11.5 10.5 C13.5 12 16 12 18 11 Z" fill="#6CC04A" stroke="#202124" stroke-width="1.2"/>
        <path d="M18 11 C21 7.5 24.5 8 24.5 10.5 C22.5 12 20 12 18 11 Z" fill="#6CC04A" stroke="#202124" stroke-width="1.2"/>
        <circle cx="18" cy="20.5" r="8.5" fill="#C51A4A" stroke="#202124" stroke-width="1.4"/>
        <circle cx="15" cy="17.5" r="2.2" fill="#E32F61"/>
        <circle cx="21" cy="17.5" r="2.2" fill="#E32F61"/>
        <circle cx="18" cy="22" r="2.4" fill="#E32F61"/>
        <circle cx="13.8" cy="22.8" r="1.9" fill="#E32F61"/>
        <circle cx="22.2" cy="22.8" r="1.9" fill="#E32F61"/>
      </svg>`
    },
    // Creator (4 tools)
    {
      name: 'HeyGen',
      cat: 'creator',
      accent: '#7C3AED',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <defs>
          <linearGradient id="hgGrad" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="50%" stop-color="#8B5CF6"/>
            <stop offset="100%" stop-color="#F472B6"/>
          </linearGradient>
        </defs>
        <path d="M18 6 L29 14 L25 28 L11 28 L7 14 Z" fill="url(#hgGrad)"/>
        <polygon points="15.5,14.5 22.5,18.5 15.5,22.5" fill="#FFFFFF"/>
      </svg>`
    },
    {
      name: 'Canva',
      cat: 'creator',
      accent: '#00C4CC',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <defs>
          <linearGradient id="canvaGrad" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#00C4CC"/>
            <stop offset="55%" stop-color="#3B82F6"/>
            <stop offset="100%" stop-color="#7D2AE8"/>
          </linearGradient>
        </defs>
        <circle cx="18" cy="18" r="12.5" fill="url(#canvaGrad)"/>
        <path d="M22.2 14.2 C20.8 12.2 17.5 12 15.2 14.5 C13 17 13.2 21.5 15.8 23.2 C18.2 24.6 21 23.6 22.4 21.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      </svg>`
    },
    {
      name: 'CapCut',
      cat: 'creator',
      accent: '#202124',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 11 L27 23 V26 H9 V21"/>
        <path d="M9 25 L27 13 V10 H9 V15"/>
      </svg>`
    },
    {
      name: 'OBS Studio',
      cat: 'creator',
      accent: '#302E31',
      svg: `<svg viewBox="0 0 36 36" width="32" height="32" fill="none">
        <circle cx="18" cy="18" r="12.5" fill="#202124"/>
        <path d="M18 9 A5.5 5.5 0 0 1 22.5 17.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M25.5 22.5 A5.5 5.5 0 0 1 15.5 22" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M10.5 22.5 A5.5 5.5 0 0 1 16 12.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`
    }
  ];

  /* ========================================================================
     Aligned 4-Domain Projects (AI & ML, Game Dev, Web & App, Simulation)
     ======================================================================== */
  const PROJECTS = [
    {
      id: 'visionsense-ai',
      title: 'VisionSense AI',
      category: 'ai',
      categoryLabel: { en: 'AI & ML', vi: 'AI & ML' },
      accent: '#4285F4',
      pillBg: '#D2E3FC',
      shortDesc: {
        en: 'Real-time computer vision analytics & gesture recognition running in the browser.',
        vi: 'Phân tích thị giác máy tính và nhận diện cử chỉ thời gian thực ngay trên trình duyệt.'
      },
      fullDesc: {
        en: 'Combines lightweight PyTorch/ONNX models with WebGPU inference to detect poses, hand gestures, and live scene metrics with minimal latency and interactive visual overlays.',
        vi: 'Kết hợp mô hình PyTorch/ONNX gọn nhẹ với suy luận WebGPU để nhận diện dáng người, cử chỉ tay và thống kê khung hình trực tiếp với độ trễ cực thấp.'
      },
      tags: ['Python', 'PyTorch', 'OpenCV', 'WebGPU'],
      gradient: '#4285F4',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`
    },
    {
      id: 'spark-notes-ai',
      title: 'Spark Notes AI',
      category: 'ai',
      categoryLabel: { en: 'AI & ML', vi: 'AI & ML' },
      accent: '#4285F4',
      pillBg: '#D2E3FC',
      shortDesc: {
        en: 'Multimodal study & RAG assistant powered by Gemini API for visual concept maps.',
        vi: 'Trợ lý học tập đa phương thức & RAG dùng Gemini API tạo sơ đồ tư duy trực quan.'
      },
      fullDesc: {
        en: 'Transforms PDFs, lecture notes, and code snippets into interactive flashcards, semantic search clusters, and guided Q&A threads using retrieval-augmented generation.',
        vi: 'Biến tài liệu PDF, ghi chú bài học và đoạn mã thành thẻ ghi nhớ tương tác, cụm tìm kiếm ngữ nghĩa và hỏi đáp có dẫn chứng bằng kiến trúc RAG.'
      },
      tags: ['Gemini API', 'RAG', 'TypeScript', 'React'],
      gradient: '#1A73E8',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>`
    },
    {
      id: 'neon-orbit',
      title: 'Neon Orbit',
      category: 'game',
      categoryLabel: { en: 'Game Dev', vi: 'Game Dev' },
      accent: '#34A853',
      pillBg: '#CEEAD6',
      shortDesc: {
        en: 'Fast-paced 2D gravity-arcade game with procedural starfields and snappy game feel.',
        vi: 'Game arcade trọng lực 2D nhịp độ nhanh với bản đồ sinh tự động và hiệu ứng đã tay.'
      },
      fullDesc: {
        en: 'Built in Unity/C# with custom orbital physics, dynamic difficulty curves, reactive synth audio cues, and particle-rich hit-stop feedback tuned for 60fps play.',
        vi: 'Xây dựng trên Unity/C# với cơ chế quỹ đạo trọng lực tùy biến, độ khó tự điều chỉnh, âm thanh phản hồi linh hoạt và hiệu ứng hạt mượt mà ở 60fps.'
      },
      tags: ['Unity', 'C#', 'Procedural Gen', '2D Physics'],
      gradient: '#34A853',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4"/><circle cx="15.5" cy="11" r="0.8" fill="currentColor"/><circle cx="17.5" cy="13" r="0.8" fill="currentColor"/></svg>`
    },
    {
      id: 'echo-quest',
      title: 'Echo Quest',
      category: 'game',
      categoryLabel: { en: 'Game Dev', vi: 'Game Dev' },
      accent: '#34A853',
      pillBg: '#CEEAD6',
      shortDesc: {
        en: 'Narrative indie adventure featuring adaptive AI companions and branching puzzles.',
        vi: 'Game phiêu lưu kể chuyện với nhân vật đồng hành AI linh hoạt và câu đố phân nhánh.'
      },
      fullDesc: {
        en: 'An experimental game blending classic top-down exploration with LLM-guided NPC memory so characters react organically to choices players make across chapters.',
        vi: 'Dự án game thử nghiệm kết hợp phiêu lưu góc nhìn từ trên xuống cùng hệ thống trí nhớ NPC ứng dụng LLM giúp nhân vật phản hồi tự nhiên theo lựa chọn của người chơi.'
      },
      tags: ['Unity', 'AI NPCs', 'Behavior Trees', 'Game Design'],
      gradient: '#1E8E3E',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
    },
    {
      id: 'saigon-pulse',
      title: 'Saigon Pulse',
      category: 'web',
      categoryLabel: { en: 'Web & App', vi: 'Web & App' },
      accent: '#F9AB00',
      pillBg: '#FEEFC3',
      shortDesc: {
        en: 'Smart Ho Chi Minh City metro & transit companion with offline route explorer.',
        vi: 'Ứng dụng tra cứu metro & tuyến xe TP.HCM thông minh hỗ trợ xem lộ trình offline.'
      },
      fullDesc: {
        en: 'A Material 3 mobile & web companion helping commuters navigate Ho Chi Minh City metro stations, real-time bus intervals, and cleanest transfer routes.',
        vi: 'Ứng dụng chuẩn Material 3 giúp người dân TP. Hồ Chí Minh tra cứu ga metro, thời gian xe buýt đến trạm và lộ trình trung chuyển nhanh gọn ngay cả khi ngoại tuyến.'
      },
      tags: ['Kotlin', 'Flutter', 'Maps SDK', 'Firebase'],
      gradient: '#F9AB00',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16"/><circle cx="8.5" cy="14" r="1" fill="currentColor"/><circle cx="15.5" cy="14" r="1" fill="currentColor"/><path d="m7 21 2-4M17 21l-2-4"/></svg>`
    },
    {
      id: 'sticker-canvas',
      title: 'Sticker Canvas',
      category: 'web',
      categoryLabel: { en: 'Web & App', vi: 'Web & App' },
      accent: '#F9AB00',
      pillBg: '#FEEFC3',
      shortDesc: {
        en: 'Collaborative browser whiteboard with die-cut vector stickers and instant export.',
        vi: 'Bảng trắng trực tuyến cộng tác với bộ sticker vector kéo thả và xuất ảnh nhanh.'
      },
      fullDesc: {
        en: 'An interactive web canvas built for brainstorming and workshops — drop playful vector stickers, sketch ideas in real time, and export crisp SVG/PNG snapshots.',
        vi: 'Bảng vẽ tương tác trên trình duyệt dành cho workshop và brainstorm nhóm — dán sticker vector sinh động, phác thảo trực tiếp và xuất file SVG/PNG sắc nét.'
      },
      tags: ['TypeScript', 'HTML5 Canvas', 'SVG', 'Firebase'],
      gradient: '#E37400',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>`
    },
    {
      id: 'crowdflow-sim',
      title: 'CrowdFlow Sim',
      category: 'sim',
      categoryLabel: { en: 'Simulation', vi: 'Mô phỏng' },
      accent: '#EA4335',
      pillBg: '#FAD2CF',
      shortDesc: {
        en: 'Multi-agent urban traffic & pedestrian flow simulator with live bottleneck heatmaps.',
        vi: 'Mô phỏng dòng giao thông & người đi bộ đa tác tử kèm bản đồ nhiệt điểm nghẽn.'
      },
      fullDesc: {
        en: 'Models thousands of autonomous agents navigating customizable intersections and public spaces, allowing users to tweak signal timing and observe emergent congestion patterns.',
        vi: 'Mô phỏng hàng nghìn tác tử tự hành di chuyển qua các giao lộ và không gian công cộng tùy chỉnh, cho phép thay đổi nhịp đèn và quan sát điểm ùn tắc trực tiếp.'
      },
      tags: ['C++', 'Multi-Agent', 'Simulation', 'Data Viz'],
      gradient: '#EA4335',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`
    },
    {
      id: 'physics-lab-3d',
      title: 'Physics Lab 3D',
      category: 'sim',
      categoryLabel: { en: 'Simulation', vi: 'Mô phỏng' },
      accent: '#EA4335',
      pillBg: '#FAD2CF',
      shortDesc: {
        en: 'Interactive Three.js particle, cloth, and fluid sandbox directly in the browser.',
        vi: 'Sandbox mô phỏng hạt, vải và chất lỏng 3D tương tác bằng Three.js trên trình duyệt.'
      },
      fullDesc: {
        en: 'A playful real-time physics laboratory where learners adjust gravity, wind fields, and spring constraints to watch particle systems and soft bodies respond instantaneously.',
        vi: 'Phòng thí nghiệm vật lý thời gian thực cho phép điều chỉnh trọng lực, trường gió và lực đàn hồi để quan sát hệ hạt cùng vật thể mềm phản ứng tức thì.'
      },
      tags: ['Three.js', 'WebGL', 'GLSL', 'Physics'],
      gradient: '#C5221F',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`
    },
    // Extra 4 projects on "Show More"
    {
      id: 'gesture-synth',
      title: 'GesturePlay ML',
      category: 'ai',
      categoryLabel: { en: 'AI & ML', vi: 'AI & ML' },
      accent: '#4285F4',
      pillBg: '#D2E3FC',
      shortDesc: {
        en: 'Hand-tracking interactive music & visual synthesizer powered by MediaPipe.',
        vi: 'Trình tạo âm thanh và hình ảnh tương tác bằng chuyển động tay với MediaPipe.'
      },
      fullDesc: {
        en: 'Maps finger landmarks from webcam video into real-time Web Audio chords and generative geometric shaders for playful interactive installations.',
        vi: 'Ánh xạ chuyển động các khớp ngón tay từ webcam sang hợp âm Web Audio và shader hình học thời gian thực cho các trải nghiệm nghệ thuật tương tác.'
      },
      tags: ['MediaPipe', 'JavaScript', 'Web Audio'],
      gradient: '#4285F4',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
      extra: true
    },
    {
      id: 'pixel-dungeon-ai',
      title: 'RL Maze Arena',
      category: 'game',
      categoryLabel: { en: 'Game Dev', vi: 'Game Dev' },
      accent: '#34A853',
      pillBg: '#CEEAD6',
      shortDesc: {
        en: 'Watch reinforcement-learning bots train live to solve procedurally generated mazes.',
        vi: 'Quan sát bot Học tăng cường (RL) tự luyện tập vượt mê cung sinh ngẫu nhiên trực tiếp.'
      },
      fullDesc: {
        en: 'Combines game visualization with Q-learning and PPO agent training so players can race against AI agents or redesign walls mid-training.',
        vi: 'Kết hợp trực quan hóa game cùng thuật toán Q-learning/PPO giúp người chơi thi đấu trực tiếp với bot AI hoặc thay đổi chướng ngại vật ngay lúc huấn luyện.'
      },
      tags: ['Reinforcement Learning', 'Python', 'Canvas'],
      gradient: '#34A853',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v16H4z"/><path d="M4 10h6v6M14 4v8h6"/></svg>`,
      extra: true
    },
    {
      id: 'devfest-kit',
      title: 'GDG Event Kit',
      category: 'web',
      categoryLabel: { en: 'Web & App', vi: 'Web & App' },
      accent: '#F9AB00',
      pillBg: '#FEEFC3',
      shortDesc: {
        en: 'Instant badge & speaker-card generator styled for developer community events.',
        vi: 'Trình tạo huy hiệu & thẻ diễn giả tự động cho các sự kiện cộng đồng công nghệ.'
      },
      fullDesc: {
        en: 'A lightweight web tool letting organizers generate consistent Google-colored circular badges, schedule cards, and social graphics in seconds.',
        vi: 'Công cụ web gọn nhẹ giúp ban tổ chức tạo nhanh huy hiệu tròn, lịch trình và ảnh truyền thông đồng bộ bảng màu Google chỉ trong vài giây.'
      },
      tags: ['React', 'SVG', 'Canvas Export'],
      gradient: '#F9AB00',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>`,
      extra: true
    },
    {
      id: 'ecogrid-sim',
      title: 'EcoGrid Sim',
      category: 'sim',
      categoryLabel: { en: 'Simulation', vi: 'Mô phỏng' },
      accent: '#EA4335',
      pillBg: '#FAD2CF',
      shortDesc: {
        en: 'Interactive renewable energy & smart-grid balancing simulation for city planning.',
        vi: 'Mô phỏng cân bằng lưới điện thông minh và năng lượng tái tạo cho đô thị.'
      },
      fullDesc: {
        en: 'Simulates solar, wind, battery storage, and peak urban demand cycles across weather scenarios with live stability graphs and optimization hints.',
        vi: 'Mô phỏng chu kỳ năng lượng mặt trời, điện gió, pin lưu trữ và nhu cầu giờ cao điểm theo nhiều kịch bản thời tiết cùng biểu đồ ổn định trực quan.'
      },
      tags: ['Python', 'Simulation', 'TypeScript', 'Charts'],
      gradient: '#EA4335',
      iconSvg: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
      extra: true
    }
  ];

  /* ========================================================================
     DOM References & State
     ======================================================================== */
  const htmlEl = document.documentElement;
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('backToTop');

  const langBtns = document.querySelectorAll('.lang-btn');
  const themeToggle = document.getElementById('themeToggle');

  const heroStage = document.getElementById('heroStage');
  const stageCodeCard = document.getElementById('stageCodeCard');
  const shuffleStickersBtn = document.getElementById('shuffleStickersBtn');
  const mainContentReveal = document.getElementById('mainContentReveal');
  const scrollBlurVeil = document.getElementById('scrollBlurVeil');
  const scrollCueBtn = document.getElementById('scrollCueBtn');

  const projectsGrid = document.getElementById('projectsGrid');
  const toolboxGrid = document.getElementById('toolboxGrid');
  const toolboxFilterBtns = document.querySelectorAll('.tb-filter');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const filterIndicator = document.getElementById('filterIndicator');
  const toggleMoreBtn = document.getElementById('toggleMoreProjects');

  const modal = document.getElementById('detailModal');
  const modalClose = document.getElementById('modalClose');
  const modalPrimaryBtn = document.getElementById('modalPrimaryBtn');
  const modalIcon = document.getElementById('modalIcon');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');

  const contactForm = document.getElementById('contactForm');
  const toastEl = document.getElementById('toast');

  let currentLang = localStorage.getItem('portfolio_lang') || 'en';
  if (!I18N[currentLang]) currentLang = 'en';

  let currentTheme = localStorage.getItem('portfolio_theme') || 'light';
  if (currentTheme !== 'light' && currentTheme !== 'dark') currentTheme = 'light';

  let currentFilter = 'all';
  let currentToolboxFilter = 'all';
  let showingAllProjects = false;
  let toastTimeout = null;
  let typingTimer = null;

  const t = (key) => I18N[currentLang][key] ?? I18N.en[key] ?? key;

  /* ========================================================================
     Toast & Google 4-Color Confetti Burst
     ======================================================================== */
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function spawnConfettiBurst(originX, originY, count = 20) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-pop';
      const size = 7 + Math.random() * 7;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 55 + Math.random() * 95;
      piece.style.width = `${size}px`;
      piece.style.height = `${i % 3 === 0 ? size : size * 0.65}px`;
      piece.style.left = `${originX}px`;
      piece.style.top = `${originY}px`;
      piece.style.background = GOOGLE_COLORS[i % GOOGLE_COLORS.length];
      piece.style.borderRadius = i % 2 === 0 ? '999px' : '3px';
      piece.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      piece.style.setProperty('--dy', `${Math.sin(angle) * dist - 20}px`);
      piece.style.setProperty('--dr', `${(Math.random() - 0.5) * 320}deg`);
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 900);
    }
  }

  /* ========================================================================
     Theme (Light / Dark) Controller
     ======================================================================== */
  function applyTheme(theme, notify = false) {
    currentTheme = theme;
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);

    if (themeToggle) {
      const label = theme === 'dark' ? t('ariaToLight') : t('ariaToDark');
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
    }

    if (notify) {
      showToast(theme === 'dark' ? t('toastDark') : t('toastLight'));
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ========================================================================
     Language (EN / VN) Controller
     ======================================================================== */
  function applyLanguage(lang, notify = false) {
    if (!I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);
    htmlEl.setAttribute('lang', lang === 'vi' ? 'vi' : 'en');
    document.title = t('pageTitle');

    langBtns.forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.dataset.i18n);
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = t(el.dataset.i18nHtml);
      if (typeof val === 'string') el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    applyTheme(currentTheme, false);
    renderProjects();
    requestAnimationFrame(() => updateFilterIndicator(document.querySelector('.filter-tab.active')));
    startTypingCycle();

    if (notify) {
      showToast(t('toastLang'));
    }
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.lang;
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang, true);
      }
    });
  });

  /* ========================================================================
     Typewriter Effect on Hero Name (Clara Nguyen / Ngọc Trâm) + Code Replay
     ======================================================================== */
  function startTypingCycle() {
    clearTimeout(typingTimer);
    const target = document.getElementById('typedHeadline');
    if (!target) return;

    const fullText = t('hero.name');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      target.textContent = fullText;
      return;
    }

    // Replay staggered code-line entrance inside JEMLABB card
    document.querySelectorAll('.typed-code-line').forEach((line) => {
      line.style.animation = 'none';
      void line.offsetWidth;
      line.style.animation = '';
    });

    target.textContent = '';
    let idx = 0;
    const step = () => {
      idx++;
      target.textContent = fullText.slice(0, idx);
      if (idx < fullText.length) {
        typingTimer = setTimeout(step, 76);
      }
    };
    typingTimer = setTimeout(step, 160);
  }

  /* ========================================================================
     Interactive Draggable & Pop-able GDG Stickers
     ======================================================================== */
  function initInteractiveStickers() {
    if (!heroStage) return;
    const stickers = Array.from(heroStage.querySelectorAll('.sticker.draggable'));

    if (stageCodeCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroStage.addEventListener('mousemove', (e) => {
        const rect = heroStage.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        stageCodeCard.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      heroStage.addEventListener('mouseleave', () => {
        stageCodeCard.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg)';
      });
    }

    let highestZ = 10;

    stickers.forEach((sticker) => {
      let dragging = false;
      let moved = false;
      let startX = 0;
      let startY = 0;
      let origLeft = 0;
      let origTop = 0;

      sticker.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        dragging = true;
        moved = false;
        highestZ += 1;
        sticker.style.zIndex = String(highestZ);
        sticker.classList.add('dragging');
        sticker.setPointerCapture(e.pointerId);

        const stageRect = heroStage.getBoundingClientRect();
        const stRect = sticker.getBoundingClientRect();
        origLeft = stRect.left - stageRect.left;
        origTop = stRect.top - stageRect.top;
        sticker.style.left = `${origLeft}px`;
        sticker.style.top = `${origTop}px`;
        sticker.style.right = 'auto';
        sticker.style.bottom = 'auto';

        startX = e.clientX;
        startY = e.clientY;
      });

      sticker.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;

        const maxX = heroStage.clientWidth - sticker.offsetWidth - 8;
        const maxY = heroStage.clientHeight - sticker.offsetHeight - 8;
        const nextLeft = Math.max(8, Math.min(maxX, origLeft + dx));
        const nextTop = Math.max(46, Math.min(maxY, origTop + dy));

        sticker.style.left = `${nextLeft}px`;
        sticker.style.top = `${nextTop}px`;
      });

      const endDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        sticker.classList.remove('dragging');
        if (sticker.hasPointerCapture(e.pointerId)) {
          sticker.releasePointerCapture(e.pointerId);
        }
        if (!moved) {
          const newRot = Math.round((Math.random() - 0.5) * 26);
          sticker.style.setProperty('--rot', String(newRot));
          const r = sticker.getBoundingClientRect();
          spawnConfettiBurst(r.left + r.width / 2, r.top + r.height / 2, 10);
        }
      };

      sticker.addEventListener('pointerup', endDrag);
      sticker.addEventListener('pointercancel', endDrag);
    });

    if (shuffleStickersBtn) {
      shuffleStickersBtn.addEventListener('click', () => {
        const rect = shuffleStickersBtn.getBoundingClientRect();
        spawnConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);

        const w = heroStage.clientWidth;
        const h = heroStage.clientHeight;
        const spots = [
          { left: 14, top: 50 },
          { left: w * 0.45, top: 50 },
          { left: w - 110, top: 50 },
          { left: 14, top: h - 56 },
          { left: w * 0.37, top: h - 56 },
          { left: w - 140, top: h - 56 }
        ];
        for (let i = spots.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [spots[i], spots[j]] = [spots[j], spots[i]];
        }

        stickers.forEach((st, idx) => {
          const spot = spots[idx % spots.length];
          const maxX = Math.max(10, w - st.offsetWidth - 10);
          const maxY = Math.max(48, h - st.offsetHeight - 10);
          st.style.right = 'auto';
          st.style.bottom = 'auto';
          st.style.left = `${Math.max(10, Math.min(maxX, spot.left))}px`;
          st.style.top = `${Math.max(48, Math.min(maxY, spot.top))}px`;
          st.style.setProperty('--rot', String(Math.round((Math.random() - 0.5) * 20)));
        });

        showToast(t('toastStickers'));
      });
    }
  }

  /* ========================================================================
     Scroll Progress (GPU scaleX), Smooth Blur Veil Reveal & Cached Scroll Spy
     ======================================================================== */
  const sections = Array.from(document.querySelectorAll('.hero-viewport[id], main section[id]'));
  let sectionOffsets = [];
  let forceRevealed = false;
  let isMainRevealed = false;
  let lastActiveNavId = 'home';
  let scrollTicking = false;

  function cacheSectionOffsets() {
    const sy = window.scrollY;
    sectionOffsets = sections.map((sec) => ({
      id: sec.id,
      top: sec.getBoundingClientRect().top + sy
    }));
  }

  function setMainRevealState(revealed) {
    if (!mainContentReveal || !scrollBlurVeil || isMainRevealed === revealed) return;
    isMainRevealed = revealed;
    mainContentReveal.classList.toggle('is-revealed', revealed);
    scrollBlurVeil.classList.toggle('is-hidden', revealed);
    scrollBlurVeil.setAttribute('aria-hidden', String(revealed));
  }

  function unlockAndScrollTo(selector) {
    forceRevealed = true;
    setMainRevealState(true);
    const targetEl = document.querySelector(selector);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function updateOnScroll() {
    scrollTicking = false;
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    // GPU-only progress bar transform (zero layout recalculation)
    scrollProgress.style.transform = `scaleX(${ratio})`;
    navbar.classList.toggle('scrolled', scrollY > 24);
    backToTop.classList.toggle('visible', scrollY > 460);

    // Reveal main content on scroll with clean hysteresis
    if (scrollY > 28) {
      forceRevealed = false;
      setMainRevealState(true);
    } else if (scrollY <= 4 && !forceRevealed) {
      setMainRevealState(false);
    }

    let currentId = sectionOffsets[0]?.id || 'home';
    for (let i = 0; i < sectionOffsets.length; i++) {
      if (scrollY >= sectionOffsets[i].top - 180) {
        currentId = sectionOffsets[i].id;
      }
    }

    if (currentId !== lastActiveNavId) {
      lastActiveNavId = currentId;
      navLinkItems.forEach((link) => {
        const hrefId = link.getAttribute('href')?.replace('#', '');
        link.classList.toggle('active', hrefId === currentId);
      });
    }
  }

  function handleScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', cacheSectionOffsets, { passive: true });
  window.addEventListener('load', cacheSectionOffsets);
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  if (scrollCueBtn) {
    scrollCueBtn.addEventListener('click', () => unlockAndScrollTo('#about'));
  }

  // Unlock main content immediately if user clicks any in-page link below Hero
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId !== '#home') {
        forceRevealed = true;
        setMainRevealState(true);
      } else if (targetId === '#home') {
        forceRevealed = false;
      }
    });
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ========================================================================
     Scroll Reveal Observer
     ======================================================================== */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal-up, .reveal-pop');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* Extra mini brand SVGs for Skill-card toolbox pills not in the 25-icon grid */
  const EXTRA_TOOL_ICONS = {
    'Jupyter': `<svg viewBox="0 0 36 36" fill="none"><ellipse cx="18" cy="18" rx="13" ry="6" stroke="#F37626" stroke-width="2.6"/><circle cx="28" cy="10" r="2.6" fill="#6E6E6E"/><circle cx="9" cy="26" r="2.2" fill="#9E9E9E"/><circle cx="8" cy="11" r="1.8" fill="#F37626"/></svg>`,
    'Git': `<svg viewBox="0 0 36 36" fill="none"><rect x="18" y="3" width="21" height="21" rx="3.5" transform="rotate(45 18 3)" fill="#F05032"/><circle cx="18" cy="12" r="2.3" fill="#FFFFFF"/><circle cx="18" cy="24" r="2.3" fill="#FFFFFF"/><circle cx="23.5" cy="18" r="2.3" fill="#FFFFFF"/><path d="M18 14.2 V21.8 M18 14.5 L22 17" stroke="#FFFFFF" stroke-width="2"/></svg>`,
    'Render': `<svg viewBox="0 0 36 36" fill="none"><rect x="4" y="4" width="28" height="28" rx="7" fill="#141518"/><path d="M12 24 V12 H19.5 A4.5 4.5 0 0 1 19.5 21 H12 M18 21 L24 24" stroke="#46E3B7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    'Unity Profiler': `<svg viewBox="0 0 36 36" fill="none"><rect x="4" y="6" width="28" height="24" rx="5" stroke="currentColor" stroke-width="2.2"/><path d="M8 23 L13 17 L18 20 L23 12 L28 16" stroke="#34A853" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    'WebGL': `<svg viewBox="0 0 36 36" fill="none"><polygon points="18,4 30,11 30,25 18,32 6,25 6,11" fill="#990000" fill-opacity="0.16" stroke="#D93025" stroke-width="2.4" stroke-linejoin="round"/><path d="M18 4 V18 M30 11 L18 18 M6 11 L18 18" stroke="#D93025" stroke-width="2"/></svg>`,
    'Visual Studio': `<svg viewBox="0 0 36 36" fill="none"><path d="M25.5 6 L10 21.5 L7 19.5 L11.5 18 L7 16.5 L10 14.5 L25.5 30 L30 27.8 V8.2 Z" fill="#68217A"/><path d="M25.5 6 V30 L30 27.8 V8.2 Z" fill="#9B4F96"/></svg>`,
    'Arduino IDE': `<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="13" fill="#00979D"/><path d="M12.5 14.5 C9.8 14.5 9.8 21.5 12.5 21.5 C15.2 21.5 17 18 18 18 C19 18 20.8 14.5 23.5 14.5 C26.2 14.5 26.2 21.5 23.5 21.5 C20.8 21.5 19 18 18 18 C17 18 15.2 14.5 12.5 14.5 Z" stroke="#FFFFFF" stroke-width="2.3"/></svg>`,
    'Betaflight': `<svg viewBox="0 0 36 36" fill="none"><circle cx="10" cy="10" r="4.5" stroke="#FBBC04" stroke-width="2.2"/><circle cx="26" cy="10" r="4.5" stroke="#FBBC04" stroke-width="2.2"/><circle cx="10" cy="26" r="4.5" stroke="#4285F4" stroke-width="2.2"/><circle cx="26" cy="26" r="4.5" stroke="#4285F4" stroke-width="2.2"/><path d="M13 13 L23 23 M23 13 L13 23" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="18" cy="18" r="3" fill="#EA4335"/></svg>`
  };

  /* Hydrate every Skill Card TOOLBOX pill with its matching vector icon */
  function hydrateSkillToolboxIcons() {
    const iconMap = { ...EXTRA_TOOL_ICONS };
    TOOLBOX_ITEMS.forEach((item) => {
      iconMap[item.name] = item.svg;
    });

    document.querySelectorAll('.sdc-tags > span').forEach((tag, idx) => {
      const label = tag.textContent.trim();
      const rawSvg = iconMap[label];
      if (!rawSvg) return;
      const svg = rawSvg
        .replace(/id="([^"]+)"/g, `id="$1-mini-${idx}"`)
        .replace(/url\(#([^)]+)\)/g, `url(#$1-mini-${idx})`);
      tag.innerHTML = `<span class="sdc-tag-icon" aria-hidden="true">${svg}</span>${label}`;
    });
  }

  /* ========================================================================
     Engineering Toolbox Rendering & Group Filtering
     ======================================================================== */
  function renderToolbox() {
    if (!toolboxGrid) return;
    const list = currentToolboxFilter === 'all'
      ? TOOLBOX_ITEMS
      : TOOLBOX_ITEMS.filter((item) => item.cat === currentToolboxFilter);

    toolboxGrid.innerHTML = '';
    list.forEach((tool, idx) => {
      const card = document.createElement('div');
      card.className = 'tool-card';
      card.style.setProperty('--tool-accent', tool.accent);
      card.style.animationDelay = `${idx * 0.02}s`;
      card.innerHTML = `
        <div class="tool-icon-box" aria-hidden="true">${tool.svg}</div>
        <span class="tool-name">${tool.name}</span>
      `;
      toolboxGrid.appendChild(card);
    });
  }

  toolboxFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      toolboxFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentToolboxFilter = btn.dataset.tbFilter || 'all';
      renderToolbox();
      requestAnimationFrame(cacheSectionOffsets);
    });
  });

  /* ========================================================================
     Projects Rendering & Color-Shifting Sliding Filter Indicator
     ======================================================================== */
  function updateFilterIndicator(activeBtn) {
    if (!filterIndicator || !activeBtn) return;
    const parentRect = activeBtn.parentElement.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    filterIndicator.style.width = `${btnRect.width}px`;
    filterIndicator.style.transform = `translateX(${btnRect.left - parentRect.left - 6}px)`;
    filterIndicator.style.background = activeBtn.dataset.color || '#4285F4';
  }

  function renderProjects() {
    const filtered = PROJECTS.filter((p) => {
      const matchCat = currentFilter === 'all' || p.category === currentFilter;
      const matchExtra = showingAllProjects || !p.extra || currentFilter !== 'all';
      return matchCat && matchExtra;
    });

    projectsGrid.innerHTML = '';

    filtered.forEach((project, idx) => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.style.setProperty('--card-accent', project.accent);
      card.style.animationDelay = `${idx * 0.05}s`;
      card.innerHTML = `
        <div class="project-app-icon" style="background: ${project.gradient}" aria-hidden="true">
          ${project.iconSvg}
        </div>
        <span class="project-category-pill" style="background: ${project.pillBg}">${project.categoryLabel[currentLang]}</span>
        <h3>${project.title}</h3>
        <p>${project.shortDesc[currentLang]}</p>
        <button type="button" class="project-more-btn" data-project-id="${project.id}">
          ${t('projects.explore')} <span aria-hidden="true">&rsaquo;</span>
        </button>
      `;
      projectsGrid.appendChild(card);
    });

    if (currentFilter === 'all') {
      toggleMoreBtn.style.display = 'inline-flex';
      toggleMoreBtn.textContent = showingAllProjects ? t('projects.showLess') : t('projects.showMore');
    } else {
      toggleMoreBtn.style.display = 'none';
    }
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((tBtn) => {
        tBtn.classList.remove('active');
        tBtn.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      currentFilter = tab.dataset.filter || 'all';
      updateFilterIndicator(tab);
      renderProjects();
    });
  });

  toggleMoreBtn.addEventListener('click', () => {
    showingAllProjects = !showingAllProjects;
    renderProjects();
    requestAnimationFrame(cacheSectionOffsets);
  });

  /* Domain Ribbon Pills -> Jump to Projects & Activate Matching Filter */
  document.querySelectorAll('.domain-pill[data-jump-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const targetFilter = pill.dataset.jumpFilter;
      const matchingTab = document.querySelector(`.filter-tab[data-filter="${targetFilter}"]`);
      if (matchingTab) matchingTab.click();
      unlockAndScrollTo('#projects');
    });
  });

  window.addEventListener('resize', () => {
    updateFilterIndicator(document.querySelector('.filter-tab.active'));
  });

  /* ========================================================================
     Project Detail Modal
     ======================================================================== */
  function openModal({ iconSvg, gradient, badge, title, desc, tags }) {
    modalIcon.innerHTML = iconSvg;
    modalIcon.style.background = gradient;
    modalBadge.textContent = badge;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalTags.innerHTML = tags.map((tag) => `<span class="modal-tag">${tag}</span>`).join('');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  projectsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.project-more-btn');
    if (!btn) return;
    const project = PROJECTS.find((p) => p.id === btn.dataset.projectId);
    if (!project) return;
    openModal({
      iconSvg: project.iconSvg,
      gradient: project.gradient,
      badge: `${project.categoryLabel[currentLang]} · ${t('projects.badgeSuffix')}`,
      title: project.title,
      desc: project.fullDesc[currentLang],
      tags: project.tags
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalPrimaryBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  /* ========================================================================
     Contact Copy & Email Draft
     ======================================================================== */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(I18N[currentLang].toastCopied(value));
      } catch {
        showToast(I18N[currentLang].toastContactFallback(value));
      }
    });
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = contactForm.elements;
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const subject = fields.subject.value.trim();
    const message = fields.message.value.trim();

    if (!name || !email || !subject || !message) {
      showToast(t('toastFormMissing'));
      return;
    }

    if (!fields.email.validity.valid) {
      showToast(t('toastFormInvalidEmail'));
      fields.email.focus();
      return;
    }

    const recipient = document.getElementById('contactEmail').dataset.copy;
    const body = [message.replace(/\r?\n/g, '\r\n'), '', name, email].join('\r\n');
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  /* ========================================================================
     Boot
     ======================================================================== */
  applyTheme(currentTheme, false);
  applyLanguage(currentLang, false);
  hydrateSkillToolboxIcons();
  renderToolbox();
  cacheSectionOffsets();
  updateOnScroll();
  initScrollReveal();
  initInteractiveStickers();
})();
