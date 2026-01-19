const nodemailer = require("nodemailer");
const { smtpUsername, smtpPassword } = require("../sceret");


const transporter = nodemailer.createTransport({
  host: "smtp.email.com",
  port: 587,
  secure: false, 
  auth: {
    user: smtpUsername,
    pass: smtpPassword,
  },
});

const emailNodeMailer=async(emaildata)=>{
 try {
     const mailOption={
    from: smtpUsername,
    to: emaildata.email,
    subject:emaildata.subject,
   
    html: emaildata.html,
  }
  const info=await transporter.sendMail(mailOption)
   console.log('message seet in %s', info.response )
    
 } catch (error) {
    console.error("eooro occure please sent the email")
    throw error
 }
}
//KML



module.exports={emailNodeMailer}