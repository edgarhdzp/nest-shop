export const fileNamer = (req: Express.Request, file: Express.Multer.File, callback: Function) => {

	if (!file) return callback(new Error('File is empty'), false);

	const fileExptension = file.mimetype.split('/')[1];

	const name = `${Date.now()}.${fileExptension}`;

	return callback(null, name);
}