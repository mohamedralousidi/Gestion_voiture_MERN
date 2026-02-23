// hash.js
import bcrypt from 'bcryptjs';

const hashPassword = async () => {
  const hash = await bcrypt.hash('motdepasse123', 10);
  console.log('Mot de passe hashé :', hash);
};

hashPassword();
