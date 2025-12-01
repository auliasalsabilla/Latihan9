import bcrypt from 'bcryptjs';

const hash = bcrypt.hashSync('auliasalsabilla', 10);
console.log(hash);