import gtvConfig from './modules/gtvConfig'
import gtvHome from './modules/gtvHome'
import gtvMy from './modules/gtvMy'
import gtvNovel from './modules/gtvNovel'
import gtvOriginal from './modules/gtvOriginal'
import gtvUser from './modules/gtvUser'
import gtvVideo from './modules/gtvVideo'
import User from './modules/User'
import Video from './modules/Video'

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
  gtvNovel,
  gtvOriginal,
}
