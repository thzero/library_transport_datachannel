/** make a small promise-based pause */
export const pause = (ms) => {
	ms = ms ?? 0;
	return new Promise(resolve => {
		setTimeout(() => {
			resolve();
		}, ms);
	})
};

// https://dev.to/nikosanif/create-promises-with-timeout-error-in-typescript-fmm
/** create a promise with a timeout */
export const promiseWithTimeout = (
	promise,
	ms,
	timeoutError = Error('Promise timed out')
) => {
	let timer;
	const timeout = new Promise((_, reject) => {
		timer = setTimeout(() => {
			reject(timeoutError);
		}, ms);
	});

	return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};
