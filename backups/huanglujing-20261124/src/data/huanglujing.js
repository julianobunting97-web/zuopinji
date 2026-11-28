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
  category: '乡村文旅 / 景观设计',
  period: '2026.11',
  description: '位于山东青州庙子镇黄鹿井村东南侧。方案沿崖脚布置展厅、茶室和民宿，以曲带菜园和滨水栈道串联看展、观田与亲水体验。',
  image: `${base}/diagrams/master-plan.jpg`,
  imageAlt: '倚崖寻境水彩总平面，崖脚建筑面向曲带菜园、草坪和滨水栈道',
  layout: 'wide',
  designIntro: '方案利用上部村落与低处水岸之间的高差，在崖脚安置建筑，将平地留给田园和公共游览。游客从入口庭院进入展厅，穿过菜园抵达水岸。住宿支线通往较安静的院落。',
  designHighlights: [
    { title: '依崖成境', text: '以石砌台地和院落承接高差，沿崖脚组织展厅、茶室与民宿。新建筑延续村落的石墙肌理和坡屋面轮廓。' },
    { title: '以田为园', text: '菜畦顺着砾石园路展开，游客可以贴近作物观察四季变化。展厅和茶室前保留开敞草坪，供休憩与活动。' },
    { title: '沿水慢行', text: '木栈道串联观景平台、田园连接桥和西南水庭，与田园园路形成公共游览环线。' },
  ],
  galleryDescription: '从总体鸟瞰走入入口台地、崖居民宿和曲带菜园，再沿栈道到达西南水庭。',
  gallerySubtitle: '浏览总体与节点效果图，点击「查看原图」放大细节。',
  diagramDescription: '总平面、功能分区和动线图说明场地布局，剖面与立面呈现建筑如何衔接地形高差。',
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
