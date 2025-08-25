import User from './modules/User'
import Video from './modules/Video'
import gvtUser from './modules/gvtUser'

export default {
  User,
  Video,
  gvtUser,
  globalConfig: { method: 'post', url: '/api/home/getOpenAdsAndVersion', showError: false },
  uploadImage: { method: 'uploadImage', url: `/imgUpload.php` },
  uploadVideo: { method: 'uploadvideo', url: '/' },
}
