// errors/custom-api.js
export default class CustomAPIError extends Error {
  constructor(message) {
    super(message);
  }
}

