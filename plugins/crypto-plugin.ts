// @ts-nocheck

import CryptoJS from 'crypto-js'
// @ts-nocheck

const key = CryptoJS[String.fromCharCode(101) + String.fromCharCode(110) + String.fromCharCode(99)][
String.fromCharCode(85) + String.fromCharCode(116) + String.fromCharCode(102) + String.fromCharCode(56)
  ][`${String.fromCharCode(112)}arse`](
  // '55_50_48_53_97_54_99_51_56_56_51_99_97_102_57_53_98_53_50_100_98_53_98_53_51_52_101_49_50_101_99_51'
  '99_99_56_56_100_100_99_57_51_53_55_102_102_52_54_49_101_48_56_102_48_52_55_97_101_100_101_101_54_57_50_98'
    .split('_')
    .map(a => String.fromCharCode(Number.parseInt(a)))
    .join(''),
)

const iv = CryptoJS[String.fromCharCode(101) + String.fromCharCode(110) + String.fromCharCode(99)][
String.fromCharCode(85) + String.fromCharCode(116) + String.fromCharCode(102) + String.fromCharCode(56)
  ][`${String.fromCharCode(112)}arse`](
  // '56_49_100_55_98_101_97_99_52_52_97_56_54_102_52_51'
  '101_56_57_50_50_53_99_102_98_98_105_109_103_107_99_117'
    .split('_')
    .map(a => String.fromCharCode(Number.parseInt(a)))
    .join(''),
)
// '55_50_48_53_97_54_99_51_56_56_51_99_97_102_57_53_98_53_50_100_98_53_98_53_51_52_101_49_50_101_99_51'
const appkey = '99_99_56_56_100_100_99_57_51_53_55_102_102_52_54_49_101_48_56_102_48_52_55_97_101_100_101_101_54_57_50_98'
  .split('_')
  .map(a => String.fromCharCode(Number.parseInt(a)))
  .join('')

// 报文加密
function Encrypt(word) {
  const srcs
    = CryptoJS[String.fromCharCode(101) + String.fromCharCode(110) + String.fromCharCode(99)][
      String.fromCharCode(85) + String.fromCharCode(116) + String.fromCharCode(102) + String.fromCharCode(56)
    ][`${String.fromCharCode(112)}arse`](word)
  const encrypted = CryptoJS[String.fromCharCode(65) + String.fromCharCode(69) + String.fromCharCode(83)][
    '101_110_99_114_121_112_116'
      .split('_')
      .map(a => String.fromCharCode(Number.parseInt(a)))
      .join('')
  ](srcs, key, {
    iv: iv,
    mode: CryptoJS[
      '109_111_100_101'
        .split('_')
        .map(a => String.fromCharCode(Number.parseInt(a)))
        .join('')
    ][String.fromCharCode(67) + String.fromCharCode(70) + String.fromCharCode(66)],
    padding: CryptoJS[`${String.fromCharCode(112)}ad`][`${String.fromCharCode(78)}o${String.fromCharCode(80)}adding`],
  })
  const data = encrypted[
    '99_105_112_104_101_114_116_101_120_116'
      .split('_')
      .map(a => String.fromCharCode(Number.parseInt(a)))
      .join('')
  ]
    .toString()
    [
      '116_111_85_112_112_101_114_67_97_115_101'
        .split('_')
        .map(a => String.fromCharCode(Number.parseInt(a)))
        .join('')
    ]()
  const unix_t = new Date().getTime() / 1000
  const timestamp = Number.parseInt(unix_t.toString())
  const sign = getSign({ client: 'pwa', data, timestamp })

  return SeralizeOrdered({ client: 'pwa', sign, timestamp, data })
}

// 报文解密
function Decrypt(word) {
  const encryptedHexStr
    = CryptoJS[String.fromCharCode(101) + String.fromCharCode(110) + String.fromCharCode(99)][
      '72_101_120'
        .split('_')
        .map(a => String.fromCharCode(Number.parseInt(a)))
        .join('')
    ][`${String.fromCharCode(112)}arse`](word)
  const srcs
    = CryptoJS[String.fromCharCode(101) + String.fromCharCode(110) + String.fromCharCode(99)][
      '66_97_115_101_54_52'
        .split('_')
        .map(a => String.fromCharCode(Number.parseInt(a)))
        .join('')
    ].stringify(encryptedHexStr)
  const decrypt = CryptoJS[String.fromCharCode(65) + String.fromCharCode(69) + String.fromCharCode(83)][
    '100_101_99_114_121_112_116'
      .split('_')
      .map(a => String.fromCharCode(Number.parseInt(a)))
      .join('')
  ](srcs, key, {
    iv: iv,
    mode: CryptoJS[
      '109_111_100_101'
        .split('_')
        .map(a => String.fromCharCode(Number.parseInt(a)))
        .join('')
    ][String.fromCharCode(67) + String.fromCharCode(70) + String.fromCharCode(66)],
    padding: CryptoJS[`${String.fromCharCode(112)}ad`][`${String.fromCharCode(78)}o${String.fromCharCode(80)}adding`],
  })
  const decryptedStr = decrypt.toString(
    CryptoJS[String.fromCharCode(101) + String.fromCharCode(110) + String.fromCharCode(99)][
      String.fromCharCode(85) + String.fromCharCode(116) + String.fromCharCode(102) + String.fromCharCode(56)
    ],
  )
  return JSON[`${String.fromCharCode(112)}arse`](decryptedStr.toString())
}

// 签名算法
function getSign(obj) {
  const keyValues = []
  if (typeof obj.data !== 'undefined') {
    keyValues.push(`client=${obj.client}`)
  }
  if (typeof obj.data !== 'undefined') {
    keyValues.push(`data=${obj.data}`)
  }
  if (typeof obj.errcode !== 'undefined') {
    keyValues.push(`errcode=${obj.errcode}`)
  }
  if (typeof obj.timestamp !== 'undefined') {
    keyValues.push(`timestamp=${obj.timestamp}`)
  }
  const text = keyValues.join('&') + appkey
  const sha256Text = CryptoJS.SHA256(text).toString()
  const md5Text = CryptoJS.MD5(sha256Text)
  return md5Text
}

function SeralizeOrdered(params, splitStr = '&') {
  let client
  let timestamp
  let data
  let sign
  for (const i in params) {
    const key = i
    const value = params[i]
    if (i === 'timestamp') {
      timestamp = `${key}=${value}`
    }
    else if (i === 'data') {
      data = `${key}=${value}`
    }
    else if (i === 'sign') {
      sign = `${key}=${value}`
    }
    else {
      client = `${key}=${value}`
    }
  }
  return client + splitStr + timestamp + splitStr + data + splitStr + sign
}

function getReportSign(obj, signKey = '') {
  const text = `client=${obj.client}&data=${obj.data}&timestamp=${obj.timestamp}${signKey}`
  const sha256Hex = CryptoJS.SHA256(text).toString(CryptoJS.enc.Hex)
  const md5Hex = CryptoJS.MD5(sha256Hex).toString(CryptoJS.enc.Hex)
  return md5Hex
}

function encryptReportParamsBrowser(value, { keyString = '', ivString = '', signKey = '' } = {}) {
  const word = typeof value === 'string' ? value : JSON.stringify(value)

  // CryptoJS requires WordArray
  const key = CryptoJS.enc.Utf8.parse(keyString)
  const iv = CryptoJS.enc.Utf8.parse(ivString)

  const encrypted = CryptoJS.AES.encrypt(word, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  })

  const data = encrypted.ciphertext.toString(CryptoJS.enc.Base64)

  const timestamp = Math.floor(Date.now() / 1000)

  const sign = getReportSign({ client: 'pwa', data, timestamp }, signKey)

  return `client=pwa&timestamp=${timestamp}&data=${data}&sign=${sign}`
}

export default defineNuxtPlugin((nuxtApp) => {
  return {
    provide: {
      CryptoData: {
        Decrypt,
        Encrypt,
        encryptReportParamsBrowser
      }
    }
  }
})
