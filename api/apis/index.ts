import User from './modules/User'
import Video from './modules/Video'
import gtvConfig from './modules/gtvConfig'
import gtvUser from './modules/gtvUser'
import gtvHome from './modules/gtvHome'
import gtvVideo from './modules/gtvVideo'
import gtvMy from './modules/gtvMy'

export default {
  User,
  Video,
  gtvUser,
  gtvConfig,
  globalConfig: { method: 'post', url: '/api/home/getOpenAdsAndVersion', showError: false },
  uploadImage: { method: 'uploadImage', url: `/imgUpload.php` },
  uploadVideo: { method: 'uploadvideo', url: '/' },
  gtvHome,
  gtvVideo,
  gtvMy,
}
