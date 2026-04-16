import bcrypt from "bcryptjs";
const passRound = 3;

export const bcryptPass = async (string:string) => {
  const salt = await bcrypt.genSalt(passRound);
  return bcrypt.hash(string, salt);
};

export const compareBcrypt = (bcrString:string, originalString:string) => {
  return bcrypt.compare(originalString, bcrString);
};
