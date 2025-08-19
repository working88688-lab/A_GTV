import User from './modules/User'
import Video from './modules/Video'

export default {
  User,
  Video,
  globalConfig: { method: 'post', url: '/api/home/getOpenAdsAndVersion', showError: false },
  uploadImage: { method: 'uploadImage', url: `/imgUpload.php` },
  uploadVideo: { method: 'uploadvideo', url: '/' },
}
