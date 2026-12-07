import assert from 'node:assert/strict';
import { describe, it, mock } from 'node:test';

import { promiseWithTimeout } from '../helpers.js';

describe('promiseWithTimeout', () => {
	it('resolves with the promise value', async () => {
		assert.equal(await promiseWithTimeout(Promise.resolve('value'), 1000), 'value');
	});

	it('rejects with the promise error', async () => {
		const err = new Error('failed');
		await assert.rejects(promiseWithTimeout(Promise.reject(err), 1000), err);
	});

	it('rejects with the timeout error when the promise is too slow', async () => {
		const slow = new Promise(() => {});
		await assert.rejects(promiseWithTimeout(slow, 10), { message: 'Promise timed out' });

		const custom = new Error('custom');
		await assert.rejects(promiseWithTimeout(slow, 10, custom), custom);
	});

	it('clears its timer once the promise settles', async () => {
		mock.timers.enable({ apis: [ 'setTimeout' ] });
		try {
			const clear = mock.method(globalThis, 'clearTimeout');
			await promiseWithTimeout(Promise.resolve(), 60000);
			assert.equal(clear.mock.callCount(), 1);
			clear.mock.restore();
		}
		finally {
			mock.timers.reset();
		}
	});
});
