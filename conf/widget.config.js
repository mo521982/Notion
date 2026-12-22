/**
 * 悬浮在网页上的挂件
 */
module.exports = {
  THEME_SWITCH: process.env.NEXT_PUBLIC_THEME_SWITCH || false, // 是否显示切换主题按钮
  // AI 聊天机器人相关配置已迁移至 conf/ai.config.js

  // 悬浮挂件
  WIDGET_PET: process.env.NEXT_PUBLIC_WIDGET_PET || true, // 是否显示宠物挂件
  WIDGET_PET_LINK:
    process.env.NEXT_PUBLIC_WIDGET_PET_LINK ||
    'https://cdn.jsdelivr.net/gh/imuncle/live2d@master/model/platelet-2/model.json', // 挂件模型地址 @see https://github.com/xiazeyu/live2d-widget-models
  WIDGET_PET_SWITCH_THEME:
    process.env.NEXT_PUBLIC_WIDGET_PET_SWITCH_THEME || true, // 点击宠物挂件切换博客主题

  SPOILER_TEXT_TAG: process.env.NEXT_PUBLIC_SPOILER_TEXT_TAG || '', // Spoiler文本隐藏功能，如Notion中 [sp]希望被spoiler的文字[sp]，填入[sp] 即可

  // 音乐播放插件
  MUSIC_PLAYER: process.env.NEXT_PUBLIC_MUSIC_PLAYER || true, // 是否使用音乐播放插件
  MUSIC_PLAYER_VISIBLE: process.env.NEXT_PUBLIC_MUSIC_PLAYER_VISIBLE || true, // 是否在左下角显示播放和切换，如果使用播放器，打开自动播放再隐藏，就会以类似背景音乐的方式播放，无法取消和暂停
  MUSIC_PLAYER_AUTO_PLAY:
    process.env.NEXT_PUBLIC_MUSIC_PLAYER_AUTO_PLAY || false, // 是否自动播放，不过自动播放时常不生效（移动设备不支持自动播放）
  MUSIC_PLAYER_LRC_TYPE: process.env.NEXT_PUBLIC_MUSIC_PLAYER_LRC_TYPE || '0', // 歌词显示类型，可选值： 3 | 1 | 0（0：禁用 lrc 歌词，1：lrc 格式的字符串，3：lrc 文件 url）（前提是有配置歌词路径，对 meting 无效）
  MUSIC_PLAYER_CDN_URL:
    process.env.NEXT_PUBLIC_MUSIC_PLAYER_CDN_URL ||
    'https://cdn.jsdelivr.net/npm/aplayer@1.10.0/dist/APlayer.min.js',
  MUSIC_PLAYER_ORDER: process.env.NEXT_PUBLIC_MUSIC_PLAYER_ORDER || 'list', // 默认播放方式，顺序 list，随机 random
  MUSIC_PLAYER_AUDIO_LIST: [
    {
      name: '俾面派对',
      artist: 'Beyond',
      url: 'https://pan.2xinhui.com/d/189cloud/mp3/beyond/%E4%BF%BE%E9%9D%A2%E6%B4%BE%E5%AF%B9BEYOND.mp3'
    },
    {
      name: '不再犹豫',
      artist: 'Beyond',
      url: 'https://pan.2xinhui.com/d/189cloud/mp3/beyond/%E4%B8%8D%E5%86%8D%E7%8A%B9%E8%B1%ABbeyond.mp3'
    },
    {
      name: '海阔天空',
      artist: 'Beyond',
      url: 'https://pan.2xinhui.com/d/189cloud/mp3/beyond/%E6%B5%B7%E9%98%94%E5%A4%A9%E7%A9%BAbeyond.mp3'
    },
    {
      name: '灰色轨迹',
      artist: 'Beyond',
      url: 'https://pan.2xinhui.com/d/189cloud/mp3/beyond/%E7%81%B0%E8%89%B2%E8%BD%A8%E8%BF%B9beyond.mp3'
    },
    {
      name: '旧日的足迹',
      artist: 'Beyond',
      url: 'https://pan.2xinhui.com/d/189cloud/mp3/beyond/%E6%97%A7%E6%97%A5%E7%9A%84%E8%B6%B3%E8%BF%B9Beyond.mp3'
    },
    {
      name: '冷雨夜',
      artist: 'Beyond',
      url: 'https://pan.2xinhui.com/d/189cloud/mp3/beyond/%E5%86%B7%E9%9B%A8%E5%A4%9Cbeyond.mp3'
    },
    {
      name: '喜欢你',
      artist: 'Beyond',
      url: 'https://pan.2xinhui.com/d/189cloud/mp3/beyond/%E5%96%9C%E6%AC%A2%E4%BD%A0BEYOND.mp3'
    },
    {
      name: '再见理想',
      artist: 'Beyond',
      url: 'https://pan.2xinhui.com/d/189cloud/mp3/beyond/%E5%86%8D%E8%A7%81%E7%90%86%E6%83%B3%EF%BC%8D%EF%BC%A2%EF%BC%A5%EF%BC%B9%EF%BC%AF%EF%BC%AE%EF%BC%A4.mp3'
    },
    {
      name: '曾是拥有',
      artist: 'Beyond',
      url: 'https://pan.2xinhui.com/d/189cloud/mp3/beyond/%E6%9B%BE%E6%98%AF%E6%8B%A5%E6%9C%89beyond.mp3'
    },
    {
      name: '战胜心魔',
      artist: 'Beyond',
      url: 'https://pan.2xinhui.com/d/189cloud/mp3/beyond/%E6%88%98%E8%83%9C%E5%BF%83%E9%AD%94BEYOND.mp3'
    },
    {
      name: '真的爱你',
      artist: 'Beyond',
      url: 'https://pan.2xinhui.com/d/189cloud/mp3/beyond/%E7%9C%9F%E7%9A%84%E7%88%B1%E4%BD%A0beyond.mp3'
    }
  ],
  MUSIC_PLAYER_METING: process.env.NEXT_PUBLIC_MUSIC_PLAYER_METING || false, // 是否要开启 MetingJS，从平台获取歌单。会覆盖自定义的 MUSIC_PLAYER_AUDIO_LIST，更多配置信息：https://github.com/metowolf/MetingJS
  MUSIC_PLAYER_METING_SERVER:
    process.env.NEXT_PUBLIC_MUSIC_PLAYER_METING_SERVER || 'netease', // 音乐平台，[netease, tencent, kugou, xiami, baidu]
  MUSIC_PLAYER_METING_ID:
    process.env.NEXT_PUBLIC_MUSIC_PLAYER_METING_ID || '60198', // 对应歌单的 id
  MUSIC_PLAYER_METING_LRC_TYPE:
    process.env.NEXT_PUBLIC_MUSIC_PLAYER_METING_LRC_TYPE || '1', // 已废弃！！！可选值： 3 | 1 | 0（0：禁用 lrc 歌词，1：lrc 格式的字符串，3：lrc 文件 url）

  // 一个小插件展示你的facebook fan page~ @see https://tw.andys.pro/article/add-facebook-fanpage-notionnext
  FACEBOOK_PAGE_TITLE: process.env.NEXT_PUBLIC_FACEBOOK_PAGE_TITLE || null, // 邊欄 Facebook Page widget 的標題欄，填''則無標題欄 e.g FACEBOOK 粉絲團'
  FACEBOOK_PAGE: process.env.NEXT_PUBLIC_FACEBOOK_PAGE || null, // Facebook Page 的連結 e.g https://www.facebook.com/tw.andys.pro
  FACEBOOK_PAGE_ID: process.env.NEXT_PUBLIC_FACEBOOK_PAGE_ID || '', // Facebook Page ID 來啟用 messenger 聊天功能
  FACEBOOK_APP_ID: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID || '' // Facebook App ID 來啟用 messenger 聊天功能 获取: https://developers.facebook.com/
}
