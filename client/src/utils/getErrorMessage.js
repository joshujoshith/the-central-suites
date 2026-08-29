// Extract a readable message from an API error response.
// Axios wraps server errors in error.response.data.message.
export default function getErrorMessage(error, fallback = 'Something went wrong') {
  return error?.response?.data?.message || error?.message || fallback
}
