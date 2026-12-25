/**
 * Reports failures of the default axios instance.
 *
 * Screens that import 'axios' themselves (sign in, sign up, checkout, account)
 * import this too. It used to be set up only inside apiClient.js, so those
 * screens reported nothing unless another page had already loaded it.
 */
import axios from 'axios';
import { setupAxiosInterceptor } from './errorTracking.js';

setupAxiosInterceptor(axios);
