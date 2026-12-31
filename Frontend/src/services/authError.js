/** Message to show for a failed auth request, separating "server down" from "wrong details". */
export function getAuthErrorMessage(err, fallback) {
  const message = err.response?.data?.message;
  if (message) return message;
  if (!err.response || err.response.status === 404 || err.response.status >= 500) {
    return 'Server is not responding. Please try again later.';
  }
  return fallback;
}
