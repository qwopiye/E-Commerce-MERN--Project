require("dotenv").config()

const serverPort=process.env.SERVER_PORT||3002

const mongdbUrl=process.env.MONGODB_URL||'mongodb://localhost:27017/ceommerceMean'

const jwtActivatedToken=process.env.JWT_ACTIVATED_KEY|| SDKBFGHGNBG123%$
const jwtforgatePassword=process.env.JWT_forgatePassword_KEY|| SDKBFGHGNBG123%$
const jwtAcessKye=process.env.JWT_ASCESS_KEY|| udjhvckdjfcvbjfci%W;
const paymentTripe=process.env.STRIPE_SECRET_KEY|| vdhfcbdncmdvcdsjd;

const smtpUsername=process.env.SMPT_USERNAME||''
const smtpPassword=process.env.SMPT_PASSWORD|| ''
const clienturl=process.env.client_Url;

module.exports={serverPort,mongdbUrl,jwtActivatedToken,smtpUsername,smtpPassword,clienturl,jwtAcessKye,jwtforgatePassword,paymentTripe}