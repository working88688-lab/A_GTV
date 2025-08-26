import User from './modules/User'
import Video from './modules/Video'
import gvtConfig from './modules/gvtConfig'
import gvtUser from './modules/gvtUser'
import gvtHome from './modules/gvtHome'

export default {
  User,
  Video,
  gvtUser,
  gvtConfig,
  globalConfig: { method: 'post', url: '/api/home/getOpenAdsAndVersion', showError: false },
  uploadImage: { method: 'uploadImage', url: `/imgUpload.php` },
  uploadVideo: { method: 'uploadvideo', url: '/' },
  gvtHome,
}
