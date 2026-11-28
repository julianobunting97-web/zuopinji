const base = '/portfolio/huanglujing'

const scenes = [
  ['site-aerial', '总体鸟瞰', '从崖脚建筑、田园前场到滨水栈道'],
  ['entry-terraces', '入口台地', '石阶、院落与沿高差布置的滑道'],
  ['cliffside-inn', '崖居民宿', '由开敞草坪回看民宿与崖脚台地'],
  ['curved-garden', '曲带菜园', '弧形菜畦与细砾石园路交错展开'],
  ['river-boardwalk', '滨水木栈道', '观景平台向水面展开，提供沿河停留的位置'],
  ['water-courtyard', '西南水庭', '折面亭、亲水步石与亭下坐席'],
  ['stone-courtyard', '石墙庭院', '石砌界面与院落台阶衔接室内外'],
  ['inn-corridor', '民宿连廊', '廊道串联客房，可近看村落屋面'],
  ['stream-lab', '山溪分水实验场', '让游客在互动中观察水流分合'],
]

const diagrams = [
  ['master-plan', '水彩总平面', '崖脚建筑、曲带菜园与滨水游线的整体布局'],
  ['existing-site', '场地现状', '黄鹿井村上部台地、崖脚与低处水岸'],
  ['program-zones', '功能分区', '入口、展厅茶室、民宿、田园与滨水空间'],
  ['visitor-routes', '游览动线', '公共游览环线与民宿支线'],
  ['cliff-section', '场地高差剖面', '由上部村落经崖脚建筑过渡到前场与水岸'],
  ['east-west-elevation', '东西向立面', '坡屋面、石墙和院落沿崖脚展开'],
]

export const huanglujing = {
  slug: 'huanglujing',
  title: '倚崖寻境 · 黄鹿井村文旅',
  detailTitle: '倚崖寻境',
  heroLayout: 'landscape',
  subtitle: '黄鹿井村滨水田园文旅空间设计',
  category: '乡村文旅 / 景观设计',
  period: '2026.11',
  description: '从断崖走向田园与水岸。在山东青州黄鹿井村，沿崖脚布置展厅、茶室与民宿，以曲带菜园、开敞草坪和滨水栈道串联看展、观田与临水休憩。',
  image: `${base}/diagrams/master-plan.jpg`,
  imageAlt: '倚崖寻境水彩总平面，崖脚建筑面向曲带菜园、草坪和滨水栈道',
  layout: 'wide',
  visualMode: 'poster',
  cardBoards: [
    { src: `${base}/boards/board-01.jpg`, alt: '倚崖寻境 · 场地逻辑与总体设计展板' },
    { src: `${base}/boards/board-02.jpg`, alt: '倚崖寻境 · 空间意境与场景体验展板' },
  ],
  facts: [
    { label: '项目地点', value: '山东 · 青州 · 黄鹿井村' },
    { label: '设计阶段', value: '概念方案 · 2026.11' },
    { label: '设计内容', value: '崖脚建筑 / 田园景观 / 滨水慢行' },
  ],
  designIntro: '原有村落位于上部台地，断崖将聚落与低处水岸分开。方案以台地建筑承接高差，让展厅、茶室与民宿面向平地展开院落和前场，再通过园路连接田园与水岸。由公共游览到安静住宿，形成逐渐过渡的空间层次。',
  designHighlights: [
    { title: '依崖成境', text: '以石砌台地和院落承接高差，沿崖脚组织展厅、茶室与民宿。新建筑延续村落的石墙肌理和坡屋面轮廓。' },
    { title: '以田为园', text: '菜畦顺着砾石园路展开，游客可以贴近作物观察四季变化。展厅和茶室前保留开敞草坪，供休憩与活动。' },
    { title: '沿水慢行', text: '木栈道串联观景平台、田园连接桥和西南水庭，与田园园路形成公共游览环线。' },
  ],
  visitorJourney: {
    title: '从崖脚出发，在水岸停留',
    description: '公共慢游线穿过建筑前场、田园和水岸；住宿支线通往较安静的院落与客房。',
    stops: [
      { title: '入口庭院', text: '从入口前场进入展厅认识地方营造与生活，或在茶室檐下望田。' },
      { title: '曲带菜园', text: '沿深灰细砾石园路近看作物，结合季节观察播种、生长与采收。' },
      { title: '滨水栈道', text: '从草坪或连接桥接入沿水步道，在局部加宽的平台停步观景。' },
      { title: '西侧水庭', text: '在亭下休息，临阶看水，让行走以一次安静的停留收束。' },
    ],
  },
  galleryDescription: '从总体鸟瞰走入入口台地、崖居民宿和曲带菜园，再沿栈道到达西南水庭。',
  gallerySubtitle: '浏览总体与节点效果图，点击「查看原图」放大细节。',
  diagramDescription: '从场地现状到总平面、功能分区与动线，再以剖面和立面说明建筑如何衔接地形高差。图示为概念方案表达。',
  documents: [
    { href: `${base}/documents/design-statement.pdf`, title: '设计说明', meta: 'PDF · 5 页 · 4.1 MB', download: '倚崖寻境-设计说明.pdf' },
  ],
  presentationBoards: [
    { src: `${base}/boards/board-01.jpg`, title: '场地逻辑与总体设计', meta: 'A1 展板 · 总平面、场地分析与设计策略' },
    { src: `${base}/boards/board-02.jpg`, title: '空间意境与场景体验', meta: 'A1 展板 · 建筑、田园与滨水节点' },
  ],
  media: {
    images: scenes.map(([file, title, meta]) => ({ src: `${base}/renders/${file}.jpg`, title, meta })),
    diagrams: diagrams.map(([file, title, meta]) => ({ src: `${base}/diagrams/${file}.jpg`, title, meta })),
    videos: [],
  },
}
