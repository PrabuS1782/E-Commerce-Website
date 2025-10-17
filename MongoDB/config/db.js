const mongoose = require("mongoose");

async function DB() {
  try {
    await mongoose.connect("mongodb+srv://prabusofficials_db_user:Prabu123@mongodata.v8yvkld.mongodb.net/?retryWrites=true&w=majority&appName=mongoData",
      {
        ssl:true,
        tlsAllowInvalidCertificates:false
      }
    );
    console.log("DB Connected Successfully");
  } catch (err) {
    console.log(err);
  }
}
module.exports = DB;
