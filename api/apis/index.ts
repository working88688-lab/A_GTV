import config from './modules/config'
import home from './modules/home'
import my from './modules/my'
import novel from './modules/novel'
import original from './modules/original'
import user from './modules/user'
import video from './modules/video'

export default {
  user,
  config,
  globalConfig: { method: 'post', url: '/api/home/getOpenAdsAndVersion', showError: false },
  webSdkConfig: { method: 'post', url: '/api/clientsdkreport/event', mapping: {} },
  uploadImage: { method: 'uploadImage', url: `/imgUpload.php` },
  uploadVideo: { method: 'uploadvideo', url: '/' },
  home,
  video,
  my,
  novel,
  original,
}
