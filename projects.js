// Sao chép một mục từ { đến }, để thêm dự án. Đặt mục mới lên đầu để hiện trước.
// visible: false để ẩn. Xóa cả mục để bỏ hẳn. Mục 9 trở đi nằm trong “Xem thêm”.
// category: ai, game, web hoặc sim. Mỗi nhóm có 3 biểu tượng (icon: 1, 2, 3).
// shortDesc hiện trên thẻ, fullDesc hiện khi mở chi tiết. Điền cả vi và en.
const portfolioProjects = [
  {
    visible: true,
    category: "ai",
    icon: 1,
    title: "VisionSense AI",
    shortDesc: {
      en: "Real-time computer vision analytics & gesture recognition running in the browser.",
      vi: "Phân tích thị giác máy tính và nhận diện cử chỉ thời gian thực ngay trên trình duyệt."
    },
    fullDesc: {
      en: "Combines lightweight PyTorch/ONNX models with WebGPU inference to detect poses, hand gestures, and live scene metrics with minimal latency and interactive visual overlays.",
      vi: "Kết hợp mô hình PyTorch/ONNX gọn nhẹ với suy luận WebGPU để nhận diện dáng người, cử chỉ tay và thống kê khung hình trực tiếp với độ trễ cực thấp."
    },
    tags: [
      "Python",
      "PyTorch",
      "OpenCV",
      "WebGPU"
    ]
  },
  {
    visible: true,
    category: "ai",
    icon: 2,
    title: "Spark Notes AI",
    shortDesc: {
      en: "Multimodal study & RAG assistant powered by Gemini API for visual concept maps.",
      vi: "Trợ lý học tập đa phương thức & RAG dùng Gemini API tạo sơ đồ tư duy trực quan."
    },
    fullDesc: {
      en: "Transforms PDFs, lecture notes, and code snippets into interactive flashcards, semantic search clusters, and guided Q&A threads using retrieval-augmented generation.",
      vi: "Biến tài liệu PDF, ghi chú bài học và đoạn mã thành thẻ ghi nhớ tương tác, cụm tìm kiếm ngữ nghĩa và hỏi đáp có dẫn chứng bằng kiến trúc RAG."
    },
    tags: [
      "Gemini API",
      "RAG",
      "TypeScript",
      "React"
    ]
  },
  {
    visible: true,
    category: "game",
    icon: 1,
    title: "Neon Orbit",
    shortDesc: {
      en: "Fast-paced 2D gravity-arcade game with procedural starfields and snappy game feel.",
      vi: "Game arcade trọng lực 2D nhịp độ nhanh với bản đồ sinh tự động và hiệu ứng đã tay."
    },
    fullDesc: {
      en: "Built in Unity/C# with custom orbital physics, dynamic difficulty curves, reactive synth audio cues, and particle-rich hit-stop feedback tuned for 60fps play.",
      vi: "Xây dựng trên Unity/C# với cơ chế quỹ đạo trọng lực tùy biến, độ khó tự điều chỉnh, âm thanh phản hồi linh hoạt và hiệu ứng hạt mượt mà ở 60fps."
    },
    tags: [
      "Unity",
      "C#",
      "Procedural Gen",
      "2D Physics"
    ]
  },
  {
    visible: true,
    category: "game",
    icon: 2,
    title: "Echo Quest",
    shortDesc: {
      en: "Narrative indie adventure featuring adaptive AI companions and branching puzzles.",
      vi: "Game phiêu lưu kể chuyện với nhân vật đồng hành AI linh hoạt và câu đố phân nhánh."
    },
    fullDesc: {
      en: "An experimental game blending classic top-down exploration with LLM-guided NPC memory so characters react organically to choices players make across chapters.",
      vi: "Dự án game thử nghiệm kết hợp phiêu lưu góc nhìn từ trên xuống cùng hệ thống trí nhớ NPC ứng dụng LLM giúp nhân vật phản hồi tự nhiên theo lựa chọn của người chơi."
    },
    tags: [
      "Unity",
      "AI NPCs",
      "Behavior Trees",
      "Game Design"
    ]
  },
  {
    visible: true,
    category: "web",
    icon: 1,
    title: "Saigon Pulse",
    shortDesc: {
      en: "Smart Ho Chi Minh City metro & transit companion with offline route explorer.",
      vi: "Ứng dụng tra cứu metro & tuyến xe TP.HCM thông minh hỗ trợ xem lộ trình offline."
    },
    fullDesc: {
      en: "A Material 3 mobile & web companion helping commuters navigate Ho Chi Minh City metro stations, real-time bus intervals, and cleanest transfer routes.",
      vi: "Ứng dụng chuẩn Material 3 giúp người dân TP. Hồ Chí Minh tra cứu ga metro, thời gian xe buýt đến trạm và lộ trình trung chuyển nhanh gọn ngay cả khi ngoại tuyến."
    },
    tags: [
      "Kotlin",
      "Flutter",
      "Maps SDK",
      "Firebase"
    ]
  },
  {
    visible: true,
    category: "web",
    icon: 2,
    title: "Sticker Canvas",
    shortDesc: {
      en: "Collaborative browser whiteboard with die-cut vector stickers and instant export.",
      vi: "Bảng trắng trực tuyến cộng tác với bộ sticker vector kéo thả và xuất ảnh nhanh."
    },
    fullDesc: {
      en: "An interactive web canvas built for brainstorming and workshops — drop playful vector stickers, sketch ideas in real time, and export crisp SVG/PNG snapshots.",
      vi: "Bảng vẽ tương tác trên trình duyệt dành cho workshop và brainstorm nhóm — dán sticker vector sinh động, phác thảo trực tiếp và xuất file SVG/PNG sắc nét."
    },
    tags: [
      "TypeScript",
      "HTML5 Canvas",
      "SVG",
      "Firebase"
    ]
  },
  {
    visible: true,
    category: "sim",
    icon: 1,
    title: "CrowdFlow Sim",
    shortDesc: {
      en: "Multi-agent urban traffic & pedestrian flow simulator with live bottleneck heatmaps.",
      vi: "Mô phỏng dòng giao thông & người đi bộ đa tác tử kèm bản đồ nhiệt điểm nghẽn."
    },
    fullDesc: {
      en: "Models thousands of autonomous agents navigating customizable intersections and public spaces, allowing users to tweak signal timing and observe emergent congestion patterns.",
      vi: "Mô phỏng hàng nghìn tác tử tự hành di chuyển qua các giao lộ và không gian công cộng tùy chỉnh, cho phép thay đổi nhịp đèn và quan sát điểm ùn tắc trực tiếp."
    },
    tags: [
      "C++",
      "Multi-Agent",
      "Simulation",
      "Data Viz"
    ]
  },
  {
    visible: true,
    category: "sim",
    icon: 2,
    title: "Physics Lab 3D",
    shortDesc: {
      en: "Interactive Three.js particle, cloth, and fluid sandbox directly in the browser.",
      vi: "Sandbox mô phỏng hạt, vải và chất lỏng 3D tương tác bằng Three.js trên trình duyệt."
    },
    fullDesc: {
      en: "A playful real-time physics laboratory where learners adjust gravity, wind fields, and spring constraints to watch particle systems and soft bodies respond instantaneously.",
      vi: "Phòng thí nghiệm vật lý thời gian thực cho phép điều chỉnh trọng lực, trường gió và lực đàn hồi để quan sát hệ hạt cùng vật thể mềm phản ứng tức thì."
    },
    tags: [
      "Three.js",
      "WebGL",
      "GLSL",
      "Physics"
    ]
  },
  {
    visible: true,
    category: "ai",
    icon: 3,
    title: "GesturePlay ML",
    shortDesc: {
      en: "Hand-tracking interactive music & visual synthesizer powered by MediaPipe.",
      vi: "Trình tạo âm thanh và hình ảnh tương tác bằng chuyển động tay với MediaPipe."
    },
    fullDesc: {
      en: "Maps finger landmarks from webcam video into real-time Web Audio chords and generative geometric shaders for playful interactive installations.",
      vi: "Ánh xạ chuyển động các khớp ngón tay từ webcam sang hợp âm Web Audio và shader hình học thời gian thực cho các trải nghiệm nghệ thuật tương tác."
    },
    tags: [
      "MediaPipe",
      "JavaScript",
      "Web Audio"
    ]
  },
  {
    visible: true,
    category: "game",
    icon: 3,
    title: "RL Maze Arena",
    shortDesc: {
      en: "Watch reinforcement-learning bots train live to solve procedurally generated mazes.",
      vi: "Quan sát bot Học tăng cường (RL) tự luyện tập vượt mê cung sinh ngẫu nhiên trực tiếp."
    },
    fullDesc: {
      en: "Combines game visualization with Q-learning and PPO agent training so players can race against AI agents or redesign walls mid-training.",
      vi: "Kết hợp trực quan hóa game cùng thuật toán Q-learning/PPO giúp người chơi thi đấu trực tiếp với bot AI hoặc thay đổi chướng ngại vật ngay lúc huấn luyện."
    },
    tags: [
      "Reinforcement Learning",
      "Python",
      "Canvas"
    ]
  },
  {
    visible: true,
    category: "web",
    icon: 3,
    title: "GDG Event Kit",
    shortDesc: {
      en: "Instant badge & speaker-card generator styled for developer community events.",
      vi: "Trình tạo huy hiệu & thẻ diễn giả tự động cho các sự kiện cộng đồng công nghệ."
    },
    fullDesc: {
      en: "A lightweight web tool letting organizers generate consistent Google-colored circular badges, schedule cards, and social graphics in seconds.",
      vi: "Công cụ web gọn nhẹ giúp ban tổ chức tạo nhanh huy hiệu tròn, lịch trình và ảnh truyền thông đồng bộ bảng màu Google chỉ trong vài giây."
    },
    tags: [
      "React",
      "SVG",
      "Canvas Export"
    ]
  },
  {
    visible: true,
    category: "sim",
    icon: 3,
    title: "EcoGrid Sim",
    shortDesc: {
      en: "Interactive renewable energy & smart-grid balancing simulation for city planning.",
      vi: "Mô phỏng cân bằng lưới điện thông minh và năng lượng tái tạo cho đô thị."
    },
    fullDesc: {
      en: "Simulates solar, wind, battery storage, and peak urban demand cycles across weather scenarios with live stability graphs and optimization hints.",
      vi: "Mô phỏng chu kỳ năng lượng mặt trời, điện gió, pin lưu trữ và nhu cầu giờ cao điểm theo nhiều kịch bản thời tiết cùng biểu đồ ổn định trực quan."
    },
    tags: [
      "Python",
      "Simulation",
      "TypeScript",
      "Charts"
    ]
  },
];
