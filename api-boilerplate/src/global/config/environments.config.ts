export const environments = () => ({
	db: {
		main: process.env.MONGO_URI,
	},
	jwt: {
		secret: process.env.JWT_SECRET,
	},
	password: {
		salt: process.env.PASSWORD_SALT,
	},
});
